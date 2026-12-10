"use client";

import { useState } from "react";
import { Plus, Trash2, Pencil, X } from "lucide-react";
import { slugify, type Category } from "@/lib/catalog";
import { supabase } from "@/lib/supabase";

const inputCls =
  "h-10 w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none";

export function CategoryManager({
  categories,
  onReload,
  onError,
}: {
  categories: Category[];
  onReload: () => Promise<void>;
  onError: (message: string | null) => void;
}) {
  const [editing, setEditing] = useState<Category | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [busy, setBusy] = useState(false);

  function startNew() {
    setEditing({
      id: "",
      name: "",
      description: "",
      image: "",
      sort_order: categories.length + 1,
    });
    setIsNew(true);
  }

  async function save() {
    if (!editing) return;
    setBusy(true);
    const payload = {
      id: editing.id || slugify(editing.name),
      name: editing.name,
      description: editing.description,
      image: editing.image,
      sort_order: editing.sort_order,
    };
    const { error } = isNew
      ? await supabase.from("categories").insert(payload)
      : await supabase
          .from("categories")
          .update(payload)
          .eq("id", editing.id);
    setBusy(false);
    if (error) {
      onError(error.message);
      return;
    }
    onError(null);
    setEditing(null);
    await onReload();
  }

  async function remove(cat: Category) {
    if (!window.confirm(`Delete category "${cat.name}"? Products keep existing but lose this category.`))
      return;
    const { error } = await supabase
      .from("categories")
      .delete()
      .eq("id", cat.id);
    if (error) {
      onError(error.message);
      return;
    }
    onError(null);
    await onReload();
  }

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-400">
          Categories group designs in the shop navigation.
        </p>
        <button
          onClick={startNew}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-orange-500 px-4 text-sm font-bold text-white hover:bg-orange-400"
        >
          <Plus className="h-4 w-4" />
          New Category
        </button>
      </div>

      <ul className="mt-4 space-y-3">
        {categories.map((cat) => (
          <li
            key={cat.id}
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-white">
                {cat.name}{" "}
                <span className="ml-1 text-xs font-normal text-neutral-500">
                  /{cat.id}
                </span>
              </p>
              <p className="truncate text-xs text-neutral-500">
                {cat.description}
              </p>
            </div>
            <div className="flex shrink-0 gap-1">
              <button
                aria-label="Edit category"
                title="Edit category"
                onClick={() => {
                  setEditing(cat);
                  setIsNew(false);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-white/5 hover:text-white"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                aria-label="Delete category"
                title="Delete category"
                onClick={() => remove(cat)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0d1526] p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">
                {isNew ? "New Category" : "Edit Category"}
              </h3>
              <button
                onClick={() => setEditing(null)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Name <span className="ml-1 text-orange-400">*</span>
                </label>
                <input
                  value={editing.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    setEditing((c) =>
                      c
                        ? {
                            ...c,
                            name,
                            id: isNew || !c.id ? slugify(name) : c.id,
                          }
                        : c
                    );
                  }}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={editing.description}
                  onChange={(e) =>
                    setEditing((c) =>
                      c ? { ...c, description: e.target.value } : c
                    )
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Image URL
                </label>
                <input
                  value={editing.image}
                  onChange={(e) =>
                    setEditing((c) => (c ? { ...c, image: e.target.value } : c))
                  }
                  placeholder="https://…"
                  className={inputCls}
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setEditing(null)}
                className="h-11 rounded-xl border border-white/15 px-6 text-sm font-semibold text-neutral-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={save}
                disabled={busy || !editing.name}
                className="h-11 rounded-xl bg-orange-500 px-6 text-sm font-bold text-white hover:bg-orange-400 disabled:opacity-50"
              >
                {busy ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
