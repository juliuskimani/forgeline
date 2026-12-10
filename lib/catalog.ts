export type GalleryView = {
  label: string;
  kind: "render" | "drawing";
  image: string;
};

export type FileEntry = {
  path: string;
  size: string;
};

export type BomRow = {
  part: string;
  partNumber: string;
  material: string;
  qty: number;
};

export type SpecRow = {
  label: string;
  value: string;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
  sort_order: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  short_description: string;
  description: string;
  category_id: string | null;
  price: number;
  formats: string[];
  image: string;
  views: GalleryView[];
  files: FileEntry[];
  files_included: string[];
  bom: BomRow[];
  processes: string[];
  complexity: string;
  specs: SpecRow[];
  reference: string;
  revision: string;
  featured: boolean;
  published: boolean;
  package_path: string | null;
};

export type AdminProductDraft = Omit<Product, "id">;

export type LicenseOption = {
  id: string;
  name: string;
  multiplier: number;
  description: string;
};

export const licenseOptions: LicenseOption[] = [
  {
    id: "personal",
    name: "Personal / Educational Use",
    multiplier: 1,
    description:
      "For learning, study and personal projects. No commercial manufacturing of the design.",
  },
  {
    id: "single-workshop",
    name: "Single-Workshop Commercial",
    multiplier: 2.5,
    description:
      "Manufacture the design commercially within one workshop or fabrication business.",
  },
  {
    id: "extended",
    name: "Extended Commercial Licence",
    multiplier: 5,
    description:
      "Multi-site production, reselling manufactured units or contract manufacturing.",
  },
];

export const brand = {
  name: "ForgeLine Engineering",
  tagline: "DESIGN. DOWNLOAD. MANUFACTURE.",
  statement:
    "Professional sheet-metal designs and complete production files, engineered to take your ideas from CAD to the workshop floor.",
  email: "hello@forgeline.example",
};

export const formatDescription: Record<string, string> = {
  STEP: "3D model",
  SLDASM: "SolidWorks assembly",
  SLDPRT: "SolidWorks part",
  PAR: "Solid Edge part",
  ASM: "Solid Edge assembly",
  DXF: "Laser cutting",
  PDF: "Drawings / docs",
  DWG: "2D drawing",
  XLSX: "Bill of materials",
};

const emptyProduct: AdminProductDraft = {
  slug: "",
  name: "",
  short_description: "",
  description: "",
  category_id: null,
  price: 0,
  formats: [],
  image: "",
  views: [],
  files: [],
  files_included: [],
  bom: [],
  processes: [],
  complexity: "",
  specs: [],
  reference: "",
  revision: "Rev A",
  featured: false,
  published: true,
  package_path: null,
};

export function newProductDraft(): AdminProductDraft {
  return { ...emptyProduct };
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
