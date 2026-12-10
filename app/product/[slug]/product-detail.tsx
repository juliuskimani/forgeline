"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ShoppingCart,
  Zap,
  ShieldCheck,
  FileDown,
  ArrowLeft,
  File,
  Folder,
  FileSpreadsheet,
  FileText,
  Boxes,
  Wrench,
  Gauge,
  BadgeCheck,
  Lock,
  X,
  ZoomIn,
} from "lucide-react";
import {
  formatDescription,
  getCategory,
  getRelated,
  isPurchasable,
  licenseOptions,
  type Product,
} from "@/lib/demo-data";
import { useCart } from "@/components/cart/cart-context";
import { ProductCard } from "@/components/cart/product-card";

function fileIcon(path: string) {
  const ext = path.split(".").pop()?.toUpperCase() ?? "";
  if (ext === "XLSX")
    return <FileSpreadsheet className="h-4 w-4 text-emerald-400" />;
  if (ext === "PDF") return <FileText className="h-4 w-4 text-red-400" />;
  if (ext === "DXF" || ext === "DWG")
    return <Wrench className="h-4 w-4 text-sky-400" />;
  if (ext === "STEP" || ext === "SLDASM" || ext === "SLDPRT")
    return <Boxes className="h-4 w-4 text-orange-400" />;
  return <File className="h-4 w-4 text-neutral-400" />;
}

const folderLabels: Record<string, string> = {
  "01_3D_CAD": "01 — 3D CAD Files",
  "02_LASER_CUTTING_DXF": "02 — Laser Cutting",
  "03_LASER_NESTING": "03 — Laser Nesting",
  "04_BENDING_DOCUMENTATION": "04 — Bending",
  "05_WELDING_ASSEMBLY": "05 — Welding & Assembly",
  "06_ENGINEERING_DOCUMENTATION": "06 — Engineering Documentation",
};

export function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [licenseId, setLicenseId] = useState(licenseOptions[0].id);
  const { addItem } = useCart();
  const category = getCategory(product.categoryId);
  const related = getRelated(product);
  const license = licenseOptions.find((l) => l.id === licenseId)!;
  const purchasable = isPurchasable(product);
  const price = useMemo(
    () => product.price * license.multiplier,
    [product.price, license.multiplier]
  );

  const view = product.views[activeImage];
  const totalFiles = product.files.length;

  // Build engineering specs from structured fields — only show supplied data.
  const engSpecs = useMemo(() => {
    const specs: { label: string; value: string }[] = [
      { label: "Product reference", value: product.reference },
      { label: "Product revision", value: product.revision },
    ];
    if (category) specs.push({ label: "Category", value: category.name });
    if (product.dimensions)
      specs.push({ label: "Overall dimensions (L × W × H)", value: product.dimensions });
    if (product.material)
      specs.push({ label: "Material", value: product.material });
    if (product.sheetThickness)
      specs.push({ label: "Sheet thickness", value: product.sheetThickness });
    if (product.componentCount !== null)
      specs.push({
        label: "Number of components",
        value: String(product.componentCount),
      });
    if (product.surfaceFinish)
      specs.push({ label: "Surface finish", value: product.surfaceFinish });
    if (product.processes.length > 0)
      specs.push({
        label: "Manufacturing processes",
        value: product.processes.join(", "),
      });
    // Include any custom specs from the data
    product.specs.forEach((s) => specs.push(s));
    return specs;
  }, [product, category]);

  // Group files by their top-level package folder for the tree view.
  const folders = useMemo(() => {
    const map = new Map<string, { file: string; size: string }[]>();
    for (const f of product.files) {
      const [folder, file] = f.path.split("/");
      if (!map.has(folder)) map.set(folder, []);
      map.get(folder)!.push({ file, size: f.size });
    }
    return Array.from(map.entries());
  }, [product.files]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/shop"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-orange-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all designs
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <button
            onClick={() => setLightboxOpen(true)}
            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10"
          >
            <Image
              src={view.image}
              alt={view.label}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover saturate-[0.6] transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1120]/40 to-transparent" />
            <span className="absolute left-3 top-3 rounded-md bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-300 backdrop-blur">
              {view.kind === "drawing" ? "Demo drawing preview" : "Demo design"}
            </span>
            <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2.5 py-1 text-[11px] text-neutral-200 backdrop-blur">
              {view.label}
            </span>
            <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <ZoomIn className="h-4 w-4" />
            </span>
          </button>
          <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
            {product.views.map((g, i) => (
              <button
                key={g.label}
                onClick={() => setActiveImage(i)}
                aria-label={g.label}
                className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all ${
                  i === activeImage
                    ? "border-orange-500 opacity-100"
                    : "border-transparent opacity-50 hover:opacity-90"
                }`}
              >
                <Image
                  src={g.image}
                  alt={g.label}
                  fill
                  sizes="120px"
                  className="object-cover saturate-[0.6]"
                />
                {g.kind === "drawing" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-[9px] font-bold uppercase tracking-wider text-white">
                    Drawing
                  </span>
                )}
              </button>
            ))}
          </div>
          <p className="mt-2 text-center text-[11px] text-neutral-500">
            Drawing previews are demo placeholders — real exports replace them
            when the product is published.
          </p>
        </div>

        {/* Info + purchase */}
        <div>
          {category && (
            <Link
              href={`/shop?category=${category.id}`}
              className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400 hover:underline"
            >
              {category.name}
            </Link>
          )}
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {product.name}
          </h1>
          <p className="mt-3 leading-relaxed text-neutral-400">
            {product.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-xs text-neutral-500">
            <span>
              Ref: <span className="text-neutral-300">{product.reference}</span>
            </span>
            <span>
              Revision:{" "}
              <span className="text-neutral-300">{product.revision}</span>
            </span>
            <span>
              {totalFiles} files · ZIP package
            </span>
          </div>

          {/* Formats */}
          <div className="mt-5 flex flex-wrap gap-2">
            {product.formats.map((f) => (
              <span
                key={f}
                title={formatDescription[f] ?? f}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-neutral-200"
              >
                {f}
                <span className="ml-1.5 font-normal text-neutral-500">
                  {formatDescription[f] ?? ""}
                </span>
              </span>
            ))}
          </div>

          {/* Purchase area */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            {purchasable ? (
              <>
                {/* Licence selector */}
                <fieldset>
                  <legend className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-400">
                    Choose your licence
                  </legend>
                  <div className="mt-3 space-y-2">
                    {licenseOptions.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${
                          licenseId === opt.id
                            ? "border-orange-500/60 bg-orange-500/[0.08]"
                            : "border-white/10 hover:border-white/25"
                        }`}
                      >
                        <input
                          type="radio"
                          name="license"
                          value={opt.id}
                          checked={licenseId === opt.id}
                          onChange={() => setLicenseId(opt.id)}
                          className="mt-1 accent-orange-500"
                        />
                        <span className="flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-white">
                              {opt.name}
                            </span>
                            <span className="text-sm font-bold text-orange-400">
                              ${(product.price * opt.multiplier).toFixed(2)}
                            </span>
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-neutral-500">
                            {opt.description}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-neutral-500">Package total</span>
                  <span className="text-3xl font-extrabold text-white">
                    ${price.toFixed(2)}
                  </span>
                </div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <button
                    onClick={() =>
                      addItem({
                        slug: product.slug,
                        name: product.name,
                        price: price,
                        image: product.image,
                      })
                    }
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:border-orange-500/60 hover:text-orange-400"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() =>
                      addItem({
                        slug: product.slug,
                        name: product.name,
                        price: price,
                        image: product.image,
                      })
                    }
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-orange-400"
                  >
                    <Zap className="h-4 w-4" />
                    Buy Now
                  </button>
                </div>
                <div className="mt-4 space-y-1.5 text-xs text-neutral-500">
                  <p className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    Secure digital download — files unlock in your account after
                    confirmed payment.
                  </p>
                  <p className="flex items-center gap-1.5">
                    <FileDown className="h-3.5 w-3.5 text-emerald-400" />
                    Organized ZIP package ({totalFiles} files) — exact contents
                    listed below.
                  </p>
                  <p className="flex items-center gap-1.5">
                    <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                    {license.name} — purchasing does not transfer copyright of the
                    engineering files.
                  </p>
                </div>
              </>
            ) : (
              <div className="py-6 text-center">
                <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-neutral-500">
                  <Lock className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-neutral-300">
                  Demonstration product
                </p>
                <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-neutral-500">
                  This is a demo design showing the documentation structure.
                  Purchasing and downloads will be enabled once a production
                  package is uploaded.
                </p>
                <p className="mt-3 text-xs text-neutral-600">
                  Price shown: ${product.price.toFixed(2)} (indicative)
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Engineering specifications */}
      <section className="mt-14">
        <h2 className="text-xl font-bold tracking-tight">
          Engineering Specifications
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          Only information that has been supplied is shown.
        </p>
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <tbody>
              {engSpecs.map((spec, i) => (
                <tr
                  key={spec.label}
                  className={i % 2 === 0 ? "bg-white/[0.03]" : ""}
                >
                  <td className="w-1/2 px-5 py-3 font-medium text-neutral-300">
                    {spec.label}
                  </td>
                  <td className="px-5 py-3 text-neutral-400">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!product.dimensions && !product.material && !product.sheetThickness && (
          <p className="mt-3 text-xs text-neutral-500">
            Demo entry — engineering dimensions, material and manufacturing
            specifications are published only on real uploaded products.
          </p>
        )}
      </section>

      {/* What's in the package — file tree */}
      <section className="mt-12">
        <div className="flex items-center gap-2">
          <Folder className="h-5 w-5 text-orange-400" />
          <h2 className="text-xl font-bold tracking-tight">
            Manufacturing Package
          </h2>
        </div>
        <p className="mt-1 text-sm text-neutral-500">
          Every purchase is a clearly organized ZIP. This package contains{" "}
          {totalFiles} files.
        </p>
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526]">
          {folders.map(([folder, files]) => (
            <div key={folder}>
              <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-5 py-2.5">
                <Folder className="h-4 w-4 text-orange-400" />
                <span className="font-mono text-xs font-bold text-neutral-200">
                  {folderLabels[folder] ?? folder}/
                </span>
              </div>
              <ul>
                {files.map((f) => (
                  <li
                    key={f.file}
                    className="flex items-center gap-3 border-b border-white/5 px-5 py-2 pl-10 last:border-b-0"
                  >
                    {fileIcon(f.file)}
                    <span className="flex-1 truncate font-mono text-xs text-neutral-300">
                      {f.file}
                    </span>
                    <span className="text-xs text-neutral-500">{f.size}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-neutral-500">
          File list shown for this product only — each product&apos;s package
          contains exactly the files uploaded for it.
        </p>
      </section>

      {/* Files included checklist */}
      <section className="mt-12">
        <h2 className="text-xl font-bold tracking-tight">Files Included</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {product.filesIncluded.map((f) => (
            <li
              key={f}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-neutral-200"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <Check className="h-3.5 w-3.5" />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Manufacturing & BOM */}
      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-orange-400" />
            <h2 className="text-xl font-bold tracking-tight">
              Manufacturing Profile
            </h2>
          </div>
          <div className="mt-5 space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500">
                <Gauge className="h-3.5 w-3.5" />
                Complexity
              </p>
              <p className="mt-1 text-sm text-neutral-300">
                {product.complexity}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Manufacturing processes
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.processes.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold tracking-tight">
            Sample Bill of Materials
          </h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/[0.05] text-left text-xs uppercase tracking-wider text-neutral-400">
                  <th className="px-4 py-3 font-semibold">Part</th>
                  <th className="px-4 py-3 font-semibold">Part No.</th>
                  <th className="px-4 py-3 font-semibold">Material</th>
                  <th className="px-4 py-3 text-right font-semibold">Qty</th>
                </tr>
              </thead>
              <tbody>
                {product.bom.map((row, i) => (
                  <tr
                    key={row.partNumber}
                    className={i % 2 === 0 ? "bg-white/[0.02]" : ""}
                  >
                    <td className="px-4 py-3 text-neutral-200">{row.part}</td>
                    <td className="px-4 py-3 font-mono text-xs text-neutral-400">
                      {row.partNumber}
                    </td>
                    <td className="px-4 py-3 text-xs text-neutral-500">
                      {row.material}
                    </td>
                    <td className="px-4 py-3 text-right text-neutral-300">
                      {row.qty}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-neutral-500">
            Sample rows for demo purposes — the published BOM accompanies the
            actual product package.
          </p>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-tight">Related Designs</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative max-h-[90vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={view.image}
                alt={view.label}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm text-neutral-300">
              {view.label}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
