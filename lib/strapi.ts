import type { Category, Product } from "./demo-data";

type Currency = "USD" | "EUR" | "KSH";
export type CatalogProduct = Product & { currency: Currency };
type DataRecord = Record<string, unknown>;

const API_URL = (process.env.STRAPI_API_URL || "http://localhost:1337").replace(/\/$/, "");

const fallbackImage =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#111827"/><path d="M250 190h300v220H250z" fill="none" stroke="#64748b" stroke-width="8"/><path d="M300 250h200M300 300h200M300 350h200" stroke="#64748b" stroke-width="8"/><text x="400" y="470" fill="#cbd5e1" font-family="Arial" font-size="28" text-anchor="middle">ForgeLine Engineering</text></svg>'
  );

function asRecord(value: unknown): DataRecord | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as DataRecord)
    : null;
}

function asArray(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  const record = asRecord(value);
  return record && Array.isArray(record.data) ? record.data : [];
}

function str(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function flattenBlocks(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    return value.map(flattenBlocks).filter(Boolean).join("\n\n");
  }
  const record = asRecord(value);
  if (!record) return "";
  if (typeof record.text === "string") return record.text;
  if (Array.isArray(record.children)) return flattenBlocks(record.children);
  return "";
}

function mediaRecord(value: unknown): DataRecord | null {
  let current = value;
  const wrapper = asRecord(current);
  if (wrapper && "data" in wrapper) current = wrapper.data;
  const record = asRecord(current);
  if (!record) return null;
  return asRecord(record.attributes) || record;
}

function mediaUrl(value: unknown): string | null {
  const media = mediaRecord(value);
  const path = media ? str(media.url) : "";
  if (!path) return null;
  try {
    return new URL(path, `${API_URL}/`).toString();
  } catch {
    return null;
  }
}

function mediaName(value: unknown): string {
  const media = mediaRecord(value);
  return media ? str(media.name) : "";
}

function mediaSize(value: unknown): string {
  const media = mediaRecord(value);
  const size = media?.size;
  if (typeof size !== "number") return "";
  return size >= 1024 ? `${(size / 1024).toFixed(1)} MB` : `${size.toFixed(0)} KB`;
}

function extension(value: string): string {
  return value.match(/\.([a-z0-9]+)$/i)?.[1].toUpperCase() || "";
}

function currencyValue(value: unknown): Currency {
  return value === "EUR" || value === "KSH" ? value : "USD";
}

async function fetchCollection(endpoint: string): Promise<DataRecord[]> {
  const response = await fetch(`${API_URL}/api/${endpoint}?populate=*`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Strapi request failed (${response.status}) for /api/${endpoint}`);
  }

  const json: unknown = await response.json();
  const root = asRecord(json);

  return root
    ? asArray(root.data)
        .map(asRecord)
        .filter((item): item is DataRecord => item !== null)
    : [];
}

export async function getStrapiCatalog(): Promise<{
  categories: Category[];
  products: CatalogProduct[];
}> {
  try {
    const [rawProducts, rawCategories] = await Promise.all([
      fetchCollection("products"),
      fetchCollection("product-categories"),
    ]);

    // Strapi stores the product relation on the category.
    // Build a lookup so each product can identify its category.
    const categoryByProduct = new Map<string, string>();

    for (const category of rawCategories) {
      const categorySlug = str(category.Slug);
      if (!categorySlug) continue;

      for (const related of asArray(category.products)) {
        const product = asRecord(related);
        if (!product) continue;

        if (product.documentId) {
          categoryByProduct.set(String(product.documentId), categorySlug);
        }
        if (product.id !== undefined) {
          categoryByProduct.set(String(product.id), categorySlug);
        }
      }
    }

    const categories: Category[] = rawCategories.map((item) => ({
      id: str(item.Slug) || String(item.documentId || item.id || ""),
      name: str(item.Name),
      description: str(item.Description),
      image: mediaUrl(item.Category_Image) || fallbackImage,
    }));

    const products: CatalogProduct[] = rawProducts.map((item) => {
      const mainImage = mediaUrl(item.Main_Image) || fallbackImage;

      const views = asArray(item.Product_Views).flatMap((entry) => {
        const view = asRecord(entry);
        if (!view) return [];

        const image = mediaUrl(view.image);
        if (!image) return [];

        return [{
          label: str(view.label) || "Product view",
          kind: view.kind === "drawing" ? "drawing" as const : "render" as const,
          image,
        }];
      });

      if (views.length === 0 && mainImage !== fallbackImage) {
        views.push({
          label: "Main product image",
          kind: "render",
          image: mainImage,
        });
      }

      const rawFiles = asArray(item.Product_Files);

      const files = rawFiles.flatMap((entry) => {
        const file = asRecord(entry);
        if (!file) return [];

        const name = str(file.fileName) || mediaName(file.file);
        if (!name) return [];

        return [{ path: name, size: mediaSize(file.file) }];
      });

      const formats = Array.from(new Set([
        ...rawFiles.map((entry) => {
          const file = asRecord(entry);
          return file
            ? extension(str(file.fileName) || mediaName(file.file))
            : "";
        }),
        extension(mediaName(item.Download_Package)),
      ].filter(Boolean)));

      const processes = asArray(item.Manufacturing_Processes)
        .map((entry) => {
          const process = asRecord(entry);
          return process ? str(process.name) : "";
        })
        .filter(Boolean);

      const primaryProcess = str(item.Manufacturing_Process);
      if (primaryProcess && !processes.includes(primaryProcess)) {
        processes.unshift(primaryProcess);
      }

      const bom = asArray(item.Bill_Of_Materials).flatMap((entry) => {
        const part = asRecord(entry);
        if (!part) return [];

        return [{
          part: str(part.part),
          partNumber: str(part.partNumber),
          material: str(part.material),
          qty: typeof part.quantity === "number" ? part.quantity : 1,
        }];
      });

      const specs = asArray(item.Technical_Specifications).flatMap((entry) => {
        const spec = asRecord(entry);
        return spec
          ? [{ label: str(spec.label), value: str(spec.value) }]
          : [];
      });

      const filesIncluded = asArray(item.Files_Included).flatMap((entry) => {
        const doc = asRecord(entry);
        return doc && str(doc.name) ? [str(doc.name)] : [];
      });

      const identifiers = [item.documentId, item.id]
        .filter((value) => value !== undefined && value !== null)
        .map(String);

      const categoryId =
        identifiers.map((key) => categoryByProduct.get(key)).find(Boolean) || "";

      return {
        slug: str(item.Slug) || String(item.documentId || item.id || ""),
        name: str(item.Product_Name),
        shortDescription: str(item.Short_Description),
        description: flattenBlocks(item.Description),
        categoryId,
        price: typeof item.Price === "number" ? item.Price : Number(item.Price || 0),
        currency: currencyValue(item.Currency),
        formats,
        image: mainImage,
        views,
        filesIncluded,
        files,
        bom,
        processes,
        complexity: str(item.Complexity),
        specs,
        reference: str(item.Product_Code),
        revision: str(item.Revision),
        featured: item.Featured === true,
        published: Boolean(item.publishedAt),
        material: str(item.Material),
        dimensions: str(item.Dimensions),
        sheetThickness: str(item.Material_Thickness),
        surfaceFinish: str(item.Surface_Finish),
        componentCount:
          typeof item.Component_Count === "number" ? item.Component_Count : null,
        packagePath: mediaUrl(item.Download_Package),
      };
    });

    return { categories, products };
  } catch (error) {
    console.error("Unable to load the ForgeLine catalogue from Strapi:", error);
    return { categories: [], products: [] };
  }
}

export async function getStrapiProductBySlug(
  slug: string
): Promise<CatalogProduct | null> {
  const { products } = await getStrapiCatalog();
  return products.find((product) => product.slug === slug) || null;
}
