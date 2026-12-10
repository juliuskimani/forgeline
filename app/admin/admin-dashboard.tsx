"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Star,
  LogOut,
  Package,
  FolderTree,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-context";
import {
  supabase,
} from "@/lib/supabase";
import {
  newProductDraft,
  slugify,
  type AdminProductDraft,
  type Category,
  type Product,
} from "@/lib/catalog";
import { ProductEditor } from "./product-editor";
import { CategoryManager } from "./category-manager";

type Tab = "products" | "categories";

export function AdminDashboard() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [dataState, setDataState] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [editing, setEditing] = useState<AdminProductDraft | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const isAdminUser = !!user && isAdmin;

  async function loadData() {
    if (!isAdminUser) return;
    setDataState("loading");
    const [prodRes, catRes] = await Promise.all([
      supabase.from("products").select("*").order("created_at", { ascending: false }),
      supabase.from("categories").select("*").order("sort_order"),
    ]);
    if (prodRes.error || catRes.error) {
      setDataState("error");
      return;
    }
    setProducts(prodRes.data as Product[]);
    setCategories(catRes.data as Category[]);
    setDataState("ready");
  }

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center">
        <p className="text-sm text-neutral-400">Checking your session…</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h1 className="text-xl font-bold">Admin access required</h1>
          <p className="mt-2 text-sm text-neutral-400">
            Sign in to manage the product catalogue.
          </p>
          <Link
            href="/signin"
            className="mt-5 inline-flex h-11 items-center rounded-xl bg-orange-500 px-6 text-sm font-bold uppercase tracking-wide text-white hover:bg-orange-400"
          >
            Go to Sign In
          </Link>
        </div>
      </main>
    );
  }

  if (!isAdminUser) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="max-w-md rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-red-400" />
          <h1 className="mt-3 text-xl font-bold text-white">Not authorized</h1>
          <p className="mt-2 text-sm text-red-200">
            This account does not have admin access. The first account created
            on the site becomes the store admin.
          </p>
          <button
            onClick={() => signOut()}
            className="mt-5 inline-flex h-11 items-center rounded-xl border border-white/20 px-6 text-sm font-semibold text-white hover:border-red-400/60"
          >
            Sign out and try another account
          </button>
        </div>
      </main>
    );
  }

  async function saveProduct(draft: AdminProductDraft) {
    const payload = {
      ...draft,
      slug: draft.slug || slugify(draft.name),
      price: Number(draft.price) || 0,
    };
    let error: string | null = null;
    if (editingId) {
      const { error: e } = await supabase
        .from("products")
        .update(payload)
        .eq("id", editingId);
      error = e?.message ?? null;
    } else {
      const { error: e } = await supabase.from("products").insert(payload);
      error = e?.message ?? null;
    }
    if (error) {
      setActionError(error);
      return false;
    }
    setEditing(null);
    setEditingId(null);
    setActionError(null);
    await loadData();
    return true;
  }

  async function togglePublished(p: Product) {
    const { error } = await supabase
      .from("products")
      .update({ published: !p.published })
      .eq("id", p.id);
    if (error) {
      setActionError(error.message);
      return;
    }
    setActionError(null);
    await loadData();
  }

  async function toggleFeatured(p: Product) {
    const { error } = await supabase
      .from("products")
      .update({ featured: !p.featured })
      .eq("id", p.id);
    if (error) {
      setActionError(error.message);
      return;
    }
    setActionError(null);
    await loadData();
  }

  async function deleteProduct(p: Product) {
    if (
      !window.confirm(
        `Delete "${p.name}" permanently? This cannot be undone.`
      )
    )
      return;
    const { error } = await supabase.from("products").delete().eq("id", p.id);
    if (error) {
      setActionError(error.message);
      return;
    }
    setActionError(null);
    await loadData();
  }

  function editProduct(p: Product) {
    const { id: _id, package_path: _pp, ...draft } = p;
    setEditingId(p.id);
    setEditing(draft as AdminProductDraft);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-neutral-400">{user.email}</p>
        </div>
        <button
          onClick={() => signOut()}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-medium text-neutral-300 hover:border-orange-500/50 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2 border-b border-white/10">
        <TabButton
          active={tab === "products"}
          onClick={() => setTab("products")}
          icon={<Package className="h-4 w-4" />}
          label={`Products (${products.length})`}
        />
        <TabButton
          active={tab === "categories"}
          onClick={() => setTab("categories")}
          icon={<FolderTree className="h-4 w-4" />}
          label={`Categories (${categories.length})`}
        />
      </div>

      {actionError && (
        <p className="mt-4 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-xs text-red-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {actionError}
        </p>
      )}

      {tab === "products" ? (
        <>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-neutral-400">
              Designs shown in the shop. Unpublished designs are hidden from
              customers.
            </p>
            <button
              onClick={() => {
                setEditingId(null);
                setEditing(newProductDraft());
              }}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-orange-500 px-4 text-sm font-bold text-white hover:bg-orange-400"
            >
              <Plus className="h-4 w-4" />
              New Product
            </button>
          </div>

          {dataState === "loading" ? (
            <p className="mt-10 text-center text-sm text-neutral-400">
              Loading catalogue…
            </p>
          ) : dataState === "error" ? (
            <p className="mt-10 text-center text-sm text-red-300">
              Could not load the catalogue. Try refreshing.
            </p>
          ) : products.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] py-16 text-center">
              <Package className="mx-auto h-10 w-10 text-neutral-700" />
              <p className="mt-3 font-medium text-neutral-300">No products yet</p>
              <p className="mt-1 text-sm text-neutral-500">
                Add your first engineering design package.
              </p>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {products.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={p.image || "https://images.pexels.com/photos/19895882/pexels-photo-19895882.jpeg?auto=compress&cs=tinysrgb&w=1200"}
                      alt={p.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-white">{p.name}</p>
                    <p className="truncate text-xs text-neutral-500">
                      {p.reference} · ${Number(p.price).toFixed(2)} · /product/{p.slug}
                    </p>
                    <div className="mt-1 flex gap-1.5">
                      {p.published ? (
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase text-emerald-400">
                          Published
                        </span>
                      ) : (
                        <span className="rounded bg-neutral-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase text-neutral-400">
                          Hidden
                        </span>
                      )}
                      {p.featured && (
                        <span className="rounded bg-orange-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase text-orange-400">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <IconButton
                      label={p.featured ? "Remove from featured" : "Mark as featured"}
                      onClick={() => toggleFeatured(p)}
                      active={p.featured}
                    >
                      <Star className="h-4 w-4" />
                    </IconButton>
                    <IconButton
                      label={p.published ? "Hide from shop" : "Publish to shop"}
                      onClick={() => togglePublished(p)}
                      active={p.published}
                    >
                      {p.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </IconButton>
                    <IconButton
                      label="View in shop"
                      href={`/product/${p.slug}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </IconButton>
                    <IconButton label="Edit" onClick={() => editProduct(p)}>
                      <Pencil className="h-4 w-4" />
                    </IconButton>
                    <IconButton
                      label="Delete"
                      danger
                      onClick={() => deleteProduct(p)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </IconButton>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <CategoryManager
          categories={categories}
          onReload={loadData}
          onError={(msg) => setActionError(msg)}
        />
      )}

      {editing && (
        <ProductEditor
          draft={editing}
          isNew={editingId === null}
          categories={categories}
          onCancel={() => {
            setEditing(null);
            setEditingId(null);
          }}
          onSave={saveProduct}
        />
      )}
    </main>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`-mb-px inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
        active
          ? "border-orange-500 text-white"
          : "border-transparent text-neutral-400 hover:text-white"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function IconButton({
  label,
  onClick,
  href,
  children,
  active,
  danger,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  children: React.ReactNode;
  active?: boolean;
  danger?: boolean;
}) {
  const cls = `flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
    danger
      ? "text-neutral-500 hover:bg-red-500/10 hover:text-red-400"
      : active
        ? "text-orange-400 hover:bg-white/5"
        : "text-neutral-500 hover:bg-white/5 hover:text-white"
  }`;
  if (href) {
    return (
      <Link href={href} aria-label={label} title={label} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button onClick={onClick} aria-label={label} title={label} className={cls}>
      {children}
    </button>
  );
}
