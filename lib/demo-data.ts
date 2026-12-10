export type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
};

export type GalleryView = {
  label: string;
  kind: "render" | "drawing";
  image: string;
};

export type FileEntry = {
  /** Path inside the downloadable package, e.g. "01_3D_CAD/Assembly.STEP" */
  path: string;
  size: string;
};

export type BomRow = {
  part: string;
  partNumber: string;
  material: string;
  qty: number;
};

export type LicenseOption = {
  id: string;
  name: string;
  multiplier: number;
  description: string;
};

export type SpecRow = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  price: number;
  formats: string[];
  image: string;
  views: GalleryView[];
  filesIncluded: string[];
  files: FileEntry[];
  bom: BomRow[];
  processes: string[];
  complexity: string;
  specs: SpecRow[];
  reference: string;
  revision: string;
  featured: boolean;
  /** Whether the product is visible in the shop. Demo products are visible but not purchasable. */
  published: boolean;
  /** Material, e.g. "Galvanized steel". Empty string means not supplied. */
  material: string;
  /** Overall dimensions display string, e.g. "1200 × 450 × 1800 mm". Empty means not supplied. */
  dimensions: string;
  /** Sheet thickness display, e.g. "1.2 mm". Empty means not supplied. */
  sheetThickness: string;
  /** Surface finish, e.g. "Powder-coated RAL 9005". Empty means not supplied. */
  surfaceFinish: string;
  /** Number of components, or null if not supplied. */
  componentCount: number | null;
  /** Storage path for the downloadable ZIP package. null means no real package uploaded yet. */
  packagePath: string | null;
};

/** Whether a product can actually be purchased: must be published, priced, and have a real package. */
export function isPurchasable(p: Product): boolean {
  return p.published && p.price > 0 && p.packagePath !== null;
}

export const brand = {
  // Placeholder brand name — change it here and it updates across the site.
  name: "ForgeLine Engineering",
  tagline: "DESIGN. DOWNLOAD. MANUFACTURE.",
  statement:
    "Professional sheet-metal designs and complete production files, engineered to take your ideas from CAD to the workshop floor.",
  email: "hello@forgeline.example",
};

export const categories: Category[] = [
  {
    id: "gondola-shelving",
    name: "Gondola Shelving Systems",
    description:
      "Modular retail shelving systems, supermarket display shelves, uprights, base shelves, brackets and accessories.",
    image:
      "https://images.pexels.com/photos/5951182/pexels-photo-5951182.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "fibre-cabinets",
    name: "Fibre Cabinet Enclosures",
    description:
      "Sheet-metal enclosures designed for fibre optic distribution, telecommunications and network infrastructure.",
    image:
      "https://images.pexels.com/photos/2420212/pexels-photo-2420212.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "electrical-enclosures",
    name: "Electrical Enclosures",
    description:
      "Electrical cabinets, control panel housings, distribution enclosures and related sheet-metal products.",
    image:
      "https://images.pexels.com/photos/33706880/pexels-photo-33706880.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "custom-products",
    name: "Custom Sheet-Metal Products",
    description:
      "Practical sheet-metal designs for industrial, commercial and general fabrication applications.",
    image:
      "https://images.pexels.com/photos/36397989/pexels-photo-36397989.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export const hero = {
  headline: "FROM ENGINEERING DESIGN TO MANUFACTURING.",
  supporting:
    "Access professional sheet-metal designs with the complete engineering documentation required for manufacturing. Explore 3D CAD assemblies, laser-cutting DXFs, nesting files, bending drawings and welding documentation — all in one downloadable package.",
  image:
    "https://images.pexels.com/photos/17180807/pexels-photo-17180807.jpeg?auto=compress&cs=tinysrgb&w=1600",
};

// Demo technical-drawing previews — replaced by real drawing exports when
// products are uploaded through the admin dashboard.
const drawingPreviews: GalleryView[] = [
  {
    label: "General arrangement drawing (demo preview)",
    kind: "drawing",
    image:
      "https://images.pexels.com/photos/6615086/pexels-photo-6615086.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    label: "Flat pattern & bend lines (demo preview)",
    kind: "drawing",
    image:
      "https://images.pexels.com/photos/4458205/pexels-photo-4458205.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const contextViews = {
  gondola: [
    {
      label: "Aisle application view",
      kind: "render" as const,
      image:
        "https://images.pexels.com/photos/16211537/pexels-photo-16211537.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
      label: "Retail environment",
      kind: "render" as const,
      image:
        "https://images.pexels.com/photos/33690927/pexels-photo-33690927.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
  ],
  cabinet: [
    {
      label: "Installation context",
      kind: "render" as const,
      image:
        "https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
      label: "Patch panel detail",
      kind: "render" as const,
      image:
        "https://images.pexels.com/photos/4508748/pexels-photo-4508748.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
  ],
};

const gondolaParts = ["Upright", "Base_Shelf", "Back_Panel", "Bracket"];
const cabinetParts = ["Enclosure_Body", "Door", "Mounting_Plate", "Gland_Plate"];

const ALL_DOCS = [
  "3D STEP assembly",
  "Native CAD assembly and part files",
  "Individual laser-cutting DXF files",
  "Laser nesting files",
  "2D engineering drawings",
  "Bending drawings and instructions",
  "Welding drawings",
  "Assembly instructions",
  "Bill of Materials",
];

// Builds the demo package file list from the product's included documentation,
// mirroring the organized ZIP folder structure shown on the product page.
function buildFiles(
  parts: string[],
  included: string[],
  hasDwg: boolean
): FileEntry[] {
  const files: FileEntry[] = [];
  if (included.includes("3D STEP assembly")) {
    files.push({ path: "01_3D_CAD/Assembly.STEP", size: "18–42 MB" });
  }
  if (included.includes("Native CAD assembly and part files")) {
    files.push({ path: "01_3D_CAD/Assembly.SLDASM", size: "6–14 MB" });
    parts.slice(0, 2).forEach((p, i) =>
      files.push({
        path: `01_3D_CAD/Individual_Parts/${p}.SLDPRT`,
        size: i === 0 ? "2.8 MB" : "1.9 MB",
      })
    );
  }
  if (included.includes("Individual laser-cutting DXF files")) {
    parts.forEach((p, i) =>
      files.push({
        path: `02_LASER_CUTTING_DXF/${p}.DXF`,
        size: i === 0 ? "412 KB" : "96–340 KB",
      })
    );
  }
  if (included.includes("Laser nesting files")) {
    files.push({ path: "03_LASER_NESTING/Nesting_Layout_01.DXF", size: "680 KB" });
    files.push({ path: "03_LASER_NESTING/Nesting_Layout_02.DXF", size: "540 KB" });
  }
  if (included.includes("Bending drawings and instructions")) {
    files.push({ path: "04_BENDING_DOCUMENTATION/Bending_Drawings.PDF", size: "3.1 MB" });
  }
  if (included.includes("Welding drawings")) {
    files.push({ path: "05_WELDING_ASSEMBLY/Welding_Drawings.PDF", size: "2.4 MB" });
  }
  if (included.includes("Assembly instructions")) {
    files.push({ path: "05_WELDING_ASSEMBLY/Assembly_Guide.PDF", size: "5.6 MB" });
  }
  if (included.includes("2D engineering drawings")) {
    files.push({ path: "06_ENGINEERING_DOCUMENTATION/General_Arrangement.PDF", size: "4.8 MB" });
    if (hasDwg) {
      files.push({ path: "06_ENGINEERING_DOCUMENTATION/General_Arrangement.DWG", size: "1.2 MB" });
    }
  }
  if (included.includes("Bill of Materials")) {
    files.push({ path: "06_ENGINEERING_DOCUMENTATION/BOM.XLSX", size: "86 KB" });
  }
  return files;
}

const gondolaBom: BomRow[] = [
  { part: "Upright", partNumber: "UP-01", material: "Sample — see product BOM", qty: 4 },
  { part: "Base Shelf", partNumber: "BS-02", material: "Sample — see product BOM", qty: 2 },
  { part: "Back Panel", partNumber: "BP-03", material: "Sample — see product BOM", qty: 2 },
  { part: "Shelf Bracket", partNumber: "BR-04", material: "Sample — see product BOM", qty: 8 },
];

const cabinetBom: BomRow[] = [
  { part: "Enclosure Body", partNumber: "EN-01", material: "Sample — see product BOM", qty: 1 },
  { part: "Door Panel", partNumber: "DR-02", material: "Sample — see product BOM", qty: 1 },
  { part: "Mounting Plate", partNumber: "MP-03", material: "Sample — see product BOM", qty: 1 },
  { part: "Gland Plate", partNumber: "GP-04", material: "Sample — see product BOM", qty: 2 },
];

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

// Demo products have no real engineering data — structured spec fields are
// empty so the detail page only shows fields that have actually been supplied.

// Demo catalogue — sample entries, clearly marked as demo content until real
// products are uploaded through the admin dashboard.
export const products: Product[] = [
  {
    slug: "modular-gondola-shelf-system",
    name: "Modular Gondola Shelf System",
    shortDescription:
      "Configurable gondola shelving with uprights, base shelves and adjustable brackets.",
    description:
      "A modular gondola shelving concept covering the core frame components: uprights, base shelves, back panels and adjustable shelf brackets. The package demonstrates the documentation structure provided with each design — from 3D CAD assemblies and laser-cutting flat patterns through to bending, welding and assembly documentation.",
    categoryId: "gondola-shelving",
    price: 129,
    formats: ["STEP", "SLDASM", "SLDPRT", "DXF", "PDF", "XLSX"],
    image:
      "https://images.pexels.com/photos/5951182/pexels-photo-5951182.jpeg?auto=compress&cs=tinysrgb&w=1200",
    views: [
      {
        label: "3D CAD rendering — isometric",
        kind: "render",
        image:
          "https://images.pexels.com/photos/32550092/pexels-photo-32550092.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      ...contextViews.gondola,
      ...drawingPreviews,
    ],
    filesIncluded: ALL_DOCS,
    files: buildFiles(gondolaParts, ALL_DOCS, false),
    bom: gondolaBom,
    processes: ["Laser cutting", "CNC bending", "MIG welding", "Powder coating"],
    complexity:
      "Intermediate — laser cutting, bending and welded frame assembly",
    specs: [],
    reference: "DEMO-GS-001",
    revision: "Rev A (demo)",
    featured: true,
    published: true,
    material: "",
    dimensions: "",
    sheetThickness: "",
    surfaceFinish: "",
    componentCount: null,
    packagePath: null,
  },
  {
    slug: "single-sided-gondola-display-unit",
    name: "Single-Sided Gondola Display Unit",
    shortDescription:
      "Wall-adjacent retail display unit with adjustable shelving positions.",
    description:
      "A single-sided gondola display unit intended for placement against a wall. The package demonstrates a complete retail display documentation set: laser-cut flat patterns, bending drawings and an assembly guide.",
    categoryId: "gondola-shelving",
    price: 89,
    formats: ["STEP", "DXF", "PDF"],
    image:
      "https://images.pexels.com/photos/16211537/pexels-photo-16211537.jpeg?auto=compress&cs=tinysrgb&w=1200",
    views: [
      {
        label: "3D CAD rendering — isometric",
        kind: "render",
        image:
          "https://images.pexels.com/photos/16211537/pexels-photo-16211537.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      contextViews.gondola[1],
      ...drawingPreviews,
    ],
    filesIncluded: [
      "3D STEP assembly",
      "Individual laser-cutting DXF files",
      "2D engineering drawings",
      "Bending drawings and instructions",
      "Assembly instructions",
    ],
    files: buildFiles(
      gondolaParts,
      [
        "3D STEP assembly",
        "Individual laser-cutting DXF files",
        "2D engineering drawings",
        "Bending drawings and instructions",
        "Assembly instructions",
      ],
      false
    ),
    bom: gondolaBom.slice(0, 3),
    processes: ["Laser cutting", "CNC bending", "Powder coating"],
    complexity: "Beginner — cutting, bending and bolt-together assembly",
    specs: [],
    reference: "DEMO-GS-002",
    revision: "Rev A (demo)",
    featured: true,
    published: true,
    material: "",
    dimensions: "",
    sheetThickness: "",
    surfaceFinish: "",
    componentCount: null,
    packagePath: null,
  },
  {
    slug: "double-sided-gondola-display-unit",
    name: "Double-Sided Gondola Display Unit",
    shortDescription:
      "Freestanding double-sided aisle display unit for supermarket mid-run placement.",
    description:
      "A freestanding, double-sided gondola display unit for central aisle placement. The package demonstrates a welded-frame documentation set with nesting layouts and a bill of materials.",
    categoryId: "gondola-shelving",
    price: 99,
    formats: ["STEP", "DXF", "PDF", "XLSX"],
    image:
      "https://images.pexels.com/photos/33690927/pexels-photo-33690927.jpeg?auto=compress&cs=tinysrgb&w=1200",
    views: [
      {
        label: "3D CAD rendering — isometric",
        kind: "render",
        image:
          "https://images.pexels.com/photos/33690927/pexels-photo-33690927.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      contextViews.gondola[0],
      ...drawingPreviews,
    ],
    filesIncluded: [
      "3D STEP assembly",
      "Individual laser-cutting DXF files",
      "Laser nesting files",
      "2D engineering drawings",
      "Welding drawings",
      "Bill of Materials",
    ],
    files: buildFiles(
      gondolaParts,
      [
        "3D STEP assembly",
        "Individual laser-cutting DXF files",
        "Laser nesting files",
        "2D engineering drawings",
        "Welding drawings",
        "Bill of Materials",
      ],
      false
    ),
    bom: gondolaBom,
    processes: ["Laser cutting", "CNC bending", "MIG welding"],
    complexity: "Intermediate — welded frame with bolt-on shelving",
    specs: [],
    reference: "DEMO-GS-003",
    revision: "Rev A (demo)",
    featured: true,
    published: true,
    material: "",
    dimensions: "",
    sheetThickness: "",
    surfaceFinish: "",
    componentCount: null,
    packagePath: null,
  },
  {
    slug: "fibre-distribution-cabinet",
    name: "Fibre Distribution Cabinet",
    shortDescription:
      "Street-side sheet-metal cabinet for fibre optic distribution and splicing.",
    description:
      "A sheet-metal fibre distribution cabinet concept for telecom networks. The package demonstrates the full enclosure documentation set: native CAD parts, DXF flat patterns, nesting layouts, bending and welding drawings, and engineering documentation.",
    categoryId: "fibre-cabinets",
    price: 149,
    formats: ["STEP", "SLDPRT", "DXF", "PDF", "DWG", "XLSX"],
    image:
      "https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?auto=compress&cs=tinysrgb&w=1200",
    views: [
      {
        label: "3D CAD rendering — isometric",
        kind: "render",
        image:
          "https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      ...contextViews.cabinet,
      ...drawingPreviews,
    ],
    filesIncluded: [
      "3D STEP assembly",
      "Native CAD assembly and part files",
      "Individual laser-cutting DXF files",
      "Laser nesting files",
      "2D engineering drawings",
      "Bending drawings and instructions",
      "Welding drawings",
      "Bill of Materials",
    ],
    files: buildFiles(
      cabinetParts,
      [
        "3D STEP assembly",
        "Native CAD assembly and part files",
        "Individual laser-cutting DXF files",
        "Laser nesting files",
        "2D engineering drawings",
        "Bending drawings and instructions",
        "Welding drawings",
        "Bill of Materials",
      ],
      true
    ),
    bom: cabinetBom,
    processes: [
      "Laser cutting",
      "CNC bending",
      "Welding",
      "Weatherproof sealing",
    ],
    complexity:
      "Advanced — weatherproof enclosure with door, sealing and mounting systems",
    specs: [],
    reference: "DEMO-FC-001",
    revision: "Rev A (demo)",
    featured: true,
    published: true,
    material: "",
    dimensions: "",
    sheetThickness: "",
    surfaceFinish: "",
    componentCount: null,
    packagePath: null,
  },
  {
    slug: "outdoor-fibre-enclosure",
    name: "Outdoor Fibre Enclosure",
    shortDescription:
      "Weather-resistant sheet-metal enclosure for outdoor fibre network hardware.",
    description:
      "An outdoor-rated sheet-metal enclosure concept for fibre access hardware. The package demonstrates a cutting-and-bending focused documentation set with an assembly guide.",
    categoryId: "fibre-cabinets",
    price: 119,
    formats: ["STEP", "DXF", "PDF"],
    image:
      "https://images.pexels.com/photos/4508748/pexels-photo-4508748.jpeg?auto=compress&cs=tinysrgb&w=1200",
    views: [
      {
        label: "3D CAD rendering — isometric",
        kind: "render",
        image:
          "https://images.pexels.com/photos/4508748/pexels-photo-4508748.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      contextViews.cabinet[0],
      ...drawingPreviews,
    ],
    filesIncluded: [
      "3D STEP assembly",
      "Individual laser-cutting DXF files",
      "2D engineering drawings",
      "Bending drawings and instructions",
      "Assembly instructions",
    ],
    files: buildFiles(
      cabinetParts,
      [
        "3D STEP assembly",
        "Individual laser-cutting DXF files",
        "2D engineering drawings",
        "Bending drawings and instructions",
        "Assembly instructions",
      ],
      false
    ),
    bom: cabinetBom.slice(0, 3),
    processes: ["Laser cutting", "CNC bending", "Weatherproof sealing"],
    complexity: "Intermediate — formed enclosure with sealing details",
    specs: [],
    reference: "DEMO-FC-002",
    revision: "Rev A (demo)",
    featured: false,
    published: true,
    material: "",
    dimensions: "",
    sheetThickness: "",
    surfaceFinish: "",
    componentCount: null,
    packagePath: null,
  },
  {
    slug: "wall-mounted-network-cabinet",
    name: "Wall-Mounted Network Cabinet",
    shortDescription:
      "Compact wall-mounted sheet-metal cabinet for network switches and patch panels.",
    description:
      "A wall-mounted network cabinet concept for IT and telecom rooms. The package demonstrates a standard enclosure documentation package with nesting files and a bill of materials.",
    categoryId: "fibre-cabinets",
    price: 79,
    formats: ["STEP", "DXF", "PDF", "XLSX"],
    image:
      "https://images.pexels.com/photos/37730212/pexels-photo-37730212.jpeg?auto=compress&cs=tinysrgb&w=1200",
    views: [
      {
        label: "3D CAD rendering — isometric",
        kind: "render",
        image:
          "https://images.pexels.com/photos/37730212/pexels-photo-37730212.jpeg?auto=compress&cs=tinysrgb&w=1200",
      },
      contextViews.cabinet[1],
      ...drawingPreviews,
    ],
    filesIncluded: [
      "3D STEP assembly",
      "Individual laser-cutting DXF files",
      "Laser nesting files",
      "2D engineering drawings",
      "Bill of Materials",
    ],
    files: buildFiles(
      cabinetParts,
      [
        "3D STEP assembly",
        "Individual laser-cutting DXF files",
        "Laser nesting files",
        "2D engineering drawings",
        "Bill of Materials",
      ],
      false
    ),
    bom: cabinetBom,
    processes: ["Laser cutting", "CNC bending", "Welding"],
    complexity: "Beginner — simple formed enclosure with welded frame",
    specs: [],
    reference: "DEMO-FC-003",
    revision: "Rev A (demo)",
    featured: false,
    published: true,
    material: "",
    dimensions: "",
    sheetThickness: "",
    surfaceFinish: "",
    componentCount: null,
    packagePath: null,
  },
];

export const showcaseImages = [
  {
    label: "Laser cutting flat patterns",
    image:
      "https://images.pexels.com/photos/29988967/pexels-photo-29988967.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    label: "Welding assembly",
    image:
      "https://images.pexels.com/photos/5845964/pexels-photo-5845964.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    label: "CNC machining",
    image:
      "https://images.pexels.com/photos/36522026/pexels-photo-36522026.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    label: "Finishing and grinding",
    image:
      "https://images.pexels.com/photos/17156135/pexels-photo-17156135.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    label: "CAD engineering work",
    image:
      "https://images.pexels.com/photos/19895882/pexels-photo-19895882.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    label: "Production floor",
    image:
      "https://images.pexels.com/photos/16058393/pexels-photo-16058393.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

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

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(id: string) {
  return categories.find((c) => c.id === id);
}

export function getRelated(product: Product, limit = 3) {
  return products
    .filter(
      (p) => p.categoryId === product.categoryId && p.slug !== product.slug
    )
    .slice(0, limit);
}
