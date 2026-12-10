"use client";

import { useEffect, useState } from "react";
import { X, Save, Plus, Trash2 } from "lucide-react";
import {
  slugify,
  type AdminProductDraft,
  type Category,
  type FileEntry,
  type GalleryView,
} from "@/lib/catalog";

export function ProductEditor({
  draft,
  isNew,
  categories,
  onCancel,
  onSave,
}: {
  draft: AdminProductDraft;
  isNew: boolean;
  categories: Category[];
  onCancel: () => void;
  onSave: (draft: AdminProductDraft) => Promise<boolean>;
}) {
  const [form, setForm] = useState<AdminProductDraft>(draft);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(draft);
  }, [draft]);

  function set<K extends keyof AdminProductDraft>(
    key: K,
    value: AdminProductDraft[K]
  ) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    const ok = await onSave(form);
    setSaving(false);
    if (!ok) setError("Could not save. Check the values and try again.");
  }

  const views = form.views ?? [];
  const files = form.files ?? [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
      <form
        onSubmit={submit}
        className="mx-auto my-6 max-w-3xl rounded-2xl border border-white/10 bg-[#0d1526] p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {isNew ? "New Product" : `Edit: ${draft.name}`}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Name" required>
            <input
              required
              value={form.name}
              onChange={(e) => {
                const name = e.target.value;
                setForm((f) => ({
                  ...f,
                  name,
                  slug:
                    !f.slug || f.slug === slugify(f.name)
                      ? slugify(name)
                      : f.slug,
                }));
              }}
              className={inputCls}
            />
          </Field>
          <Field label="URL slug">
            <input
              required
              value={form.slug}
              onChange={(e) => set("slug", slugify(e.target.value))}
              className={inputCls}
            />
          </Field>
          <Field label="Short description (used on cards)">
            <input
              value={form.short_description}
              onChange={(e) => set("short_description", e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Category">
            <select
              value={form.category_id ?? ""}
              onChange={(e) => set("category_id", e.target.value || null)}
              className={inputCls}
            >
              <option value="">— No category —</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Price (USD)">
            <input
              type="number"
              min={0}
              step="0.01"
              value={form.price}
              onChange={(e) => set("price", Number(e.target.value))}
              className={inputCls}
            />
          </Field>
          <Field label="Reference / SKU">
            <input
              value={form.reference}
              onChange={(e) => set("reference", e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Revision">
            <input
              value={form.revision}
              onChange={(e) => set("revision", e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Complexity note">
            <input
              value={form.complexity}
              onChange={(e) => set("complexity", e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Cover image URL">
            <input
              value={form.image}
              onChange={(e) => set("image", e.target.value)}
              placeholder="https://…"
              className={inputCls}
            />
          </Field>
          <Field label="Formats (comma separated: STEP, DXF, PDF…)">
            <input
              value={form.formats.join(", ")}
              onChange={(e) =>
                set(
                  "formats",
                  e.target.value
                    .split(",")
                    .map((s) => s.trim().toUpperCase())
                    .filter(Boolean)
                )
              }
              className={inputCls}
            />
          </Field>
          <Field label="Description" full>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field
            label="Manufacturing processes (comma separated)"
            full
          >
            <input
              value={form.processes.join(", ")}
              onChange={(e) =>
                set(
                  "processes",
                  e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                )
              }
              className={inputCls}
            />
          </Field>
          <Field label="Files included checklist (one per line)" full>
            <textarea
              rows={3}
              value={form.files_included.join("\n")}
              onChange={(e) =>
                set(
                  "files_included",
                  e.target.value.split("\n").map((s) => s.trim()).filter(Boolean)
                )
              }
              className={inputCls}
            />
          </Field>
        </div>

        <ListEditor<GalleryView>
          title="Gallery views"
          makeEmpty={() => ({ label: "", kind: "render", image: "" })}
          items={views}
          onChange={(v) => set("views", v)}
          render={(item, update) => (
            <div className="grid gap-2 sm:grid-cols-3">
              <input
                placeholder="Label"
                value={item.label}
                onChange={(e) => update({ label: e.target.value })}
                className={inputCls}
              />
              <select
                value={item.kind}
                onChange={(e) =>
                  update({ kind: e.target.value as GalleryView["kind"] })
                }
                className={inputCls}
              >
                <option value="render">Render</option>
                <option value="drawing">Drawing</option>
              </select>
              <input
                placeholder="Image URL"
                value={item.image}
                onChange={(e) => update({ image: e.target.value })}
                className={inputCls}
              />
            </div>
          )}
        />

        <ListEditor<FileEntry>
          title="Download package files (path — size)"
          makeEmpty={() => ({ path: "", size: "" })}
          items={files}
          onChange={(f) => set("files", f)}
          render={(item, update) => (
            <div className="grid gap-2 sm:grid-cols-[1fr,1fr,auto]">
              <input
                placeholder="01_3D_CAD/Assembly.STEP"
                value={item.path}
                onChange={(e) => update({ path: e.target.value })}
                className={inputCls}
              />
              <input
                placeholder="412 KB"
                value={item.size}
                onChange={(e) => update({ size: e.target.value })}
                className={inputCls}
              />
              <span />
            </div>
          )}
        />

        <div className="mt-5 flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm text-neutral-300">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set("featured", e.target.checked)}
              className="accent-orange-500"
            />
            Featured on homepage
          </label>
          <label className="flex items-center gap-2 text-sm text-neutral-300">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => set("published", e.target.checked)}
              className="accent-orange-500"
            />
            Published (visible in shop)
          </label>
        </div>

        {error && (
          <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-xs text-red-300">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onCancel}
            className="h-11 rounded-xl border border-white/15 px-6 text-sm font-semibold text-neutral-300 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-orange-500 px-6 text-sm font-bold text-white hover:bg-orange-400 disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving…" : "Save Product"}
          </button>
        </div>
      </form>
    </div>
  );
}

function ListEditor<T>({
  title,
  items,
  makeEmpty,
  render,
  onChange,
}: {
  title: string;
  items: T[];
  makeEmpty: () => T;
  render: (item: T, update: (patch: Partial<T>) => void) => React.ReactNode;
  onChange: (items: T[]) => void;
}) {
  return (
    <div className="mt-6">
      <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
        {title}
      </p>
      <ul className="mt-2 space-y-2">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3"
          >
            <div className="flex-1">
              {render(item, (patch) =>
                onChange(
                  items.map((it, idx) =>
                    idx === i ? { ...it, ...patch } : it
                  )
                )
              )}
            </div>
            <button
              type="button"
              aria-label="Remove entry"
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-500 hover:bg-red-500/10 hover:text-red-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => onChange([...items, makeEmpty()])}
        className="mt-2 inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-semibold text-neutral-300 hover:border-orange-500/50 hover:text-white"
      >
        <Plus className="h-3.5 w-3.5" />
        Add entry
      </button>
    </div>
  );
}

const inputCls =
  "h-10 w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none";

function Field({
  label,
  children,
  full,
  required,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
  required?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-neutral-400">
        {label}
        {required && <span className="ml-1 text-orange-400">*</span>}
      </label>
      {children}
    </div>
  );
}
