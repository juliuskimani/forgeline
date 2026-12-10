import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  ClipboardCheck,
  CreditCard,
  Download,
  Boxes,
  FileImage,
  LayoutGrid,
  Ruler,
  Flame,
  FileText,
  ShieldCheck,
  Check,
} from "lucide-react";
import {
  brand,
  categories,
  hero,
  products,
  showcaseImages,
} from "@/lib/demo-data";
import { ProductCard } from "@/components/cart/product-card";

const packageIncludes = [
  {
    icon: Boxes,
    title: "3D CAD Assemblies",
    text: "Complete 3D product models and individual component files for design visualization, modification and engineering reference.",
  },
  {
    icon: FileImage,
    title: "Laser Cutting DXF Files",
    text: "Individual flat-pattern DXF files for sheet-metal laser cutting.",
  },
  {
    icon: LayoutGrid,
    title: "Laser Nesting Files",
    text: "Organized cutting layouts to support material utilization and production planning.",
  },
  {
    icon: Ruler,
    title: "Bending Documentation",
    text: "2D bending drawings with dimensions, angles, material thickness and relevant fabrication instructions.",
  },
  {
    icon: Flame,
    title: "Welding & Assembly Drawings",
    text: "Technical drawings showing component positioning, joining locations and assembly guidance.",
  },
  {
    icon: FileText,
    title: "Engineering Drawings & BOM",
    text: "Technical drawings, dimensions, material specifications and bills of materials where provided.",
  },
];

const steps = [
  {
    icon: Search,
    step: "Step 1",
    title: "Explore",
    text: "Browse our sheet-metal product designs and select a product that meets your manufacturing needs.",
  },
  {
    icon: ClipboardCheck,
    step: "Step 2",
    title: "Review",
    text: "Inspect product images, technical specifications, material information and the list of included files.",
  },
  {
    icon: CreditCard,
    step: "Step 3",
    title: "Purchase",
    text: "Purchase your preferred engineering package securely through the website.",
  },
  {
    icon: Download,
    step: "Step 4",
    title: "Download & Manufacture",
    text: "Receive access to the downloadable files and use the documentation as a basis for your manufacturing workflow.",
  },
];

const sellingPoints = [
  "Production-focused documentation",
  "Organized CAD and manufacturing files",
  "Multiple file formats",
  "Practical sheet-metal design solutions",
  "Access to reusable engineering designs",
  "Reduced time spent developing products from scratch",
];

const footerNav = [
  {
    heading: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "Product Categories", href: "/#categories" },
      { label: "How It Works", href: "/#how-it-works" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/#about" },
      { label: "Contact", href: "/#contact" },
      { label: "Frequently Asked Questions", href: "/#contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Licensing & Usage", href: "/#about" },
      { label: "Terms and Conditions", href: "/#about" },
      { label: "Privacy Policy", href: "/#about" },
      { label: "Refund Policy", href: "/#about" },
    ],
  },
];

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <main>
      {/* SECTION B: HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src={hero.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1120] via-[#0a1120]/85 to-[#0a1120]/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              {brand.tagline}
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              {hero.supporting}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-orange-500 px-7 text-sm font-bold uppercase tracking-wide text-white transition-all hover:bg-orange-400"
              >
                Explore Designs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#how-it-works"
                className="inline-flex h-12 items-center rounded-lg border border-white/20 px-7 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:border-orange-500/60 hover:text-orange-400"
              >
                How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: CATEGORIES */}
      <section id="categories" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            title="ENGINEERED DESIGNS. READY FOR PRODUCTION."
            text="Explore our growing collection of practical sheet-metal product designs, developed with manufacturing processes in mind."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.id}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1120] to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-white group-hover:text-orange-400">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {cat.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400">
                    Explore Collection
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D: FEATURED DESIGNS */}
      <section className="border-b border-white/10 bg-[#0d1526]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            title="FEATURED ENGINEERING DESIGNS"
            text="Explore selected engineering designs available as downloadable manufacturing packages."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/20 px-7 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:border-orange-500/60 hover:text-orange-400"
            >
              Shop All Designs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION E: WHAT IS INCLUDED */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            title="MORE THAN A 3D MODEL. A COMPLETE MANUFACTURING PACKAGE."
            text="We provide the engineering documentation required to move from a digital design to physical manufacturing."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packageIncludes.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-orange-500/30"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-bold uppercase tracking-wider text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-center text-xs text-neutral-500">
            The exact contents vary by product — the complete file list is shown
            on each individual product page.
          </p>
        </div>
      </section>

      {/* SECTION F: HOW IT WORKS */}
      <section id="how-it-works" className="border-b border-white/10 bg-[#0d1526]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            title="FROM DIGITAL DESIGN TO YOUR WORKSHOP."
            text="A straightforward path from browsing to manufacturing."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div
                key={s.title}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <span className="absolute right-5 top-5 text-4xl font-black text-white/5">
                  {i + 1}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-500 text-white">
                  <s.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-orange-400">
                  {s.step}
                </p>
                <h3 className="mt-1 font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION G: WHY CHOOSE */}
      <section id="about" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                title="BUILT WITH MANUFACTURING IN MIND."
                text="Our goal is to make professional engineering designs more accessible while helping fabricators and manufacturers reduce the time between product concept and production."
              />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {sellingPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                      <Check className="h-3 w-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="https://images.pexels.com/photos/19895882/pexels-photo-19895882.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Engineering CAD work"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1120]/80 to-transparent" />
              <p className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                Engineered in SolidWorks & Solid Edge
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION H: SHOWCASE */}
      <section className="border-b border-white/10 bg-[#0d1526]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            title="SEE THE ENGINEERING BEHIND THE PRODUCT."
            text="From CAD assemblies to finished manufactured products."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {showcaseImages.map((item) => (
              <figure
                key={item.label}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10"
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-3 text-xs font-semibold text-white">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I: CTA */}
      <section id="contact" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            YOUR NEXT MANUFACTURING PROJECT STARTS HERE.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-400">
            Find practical sheet-metal engineering designs, access the production
            documentation and bring your next product to life.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center rounded-lg bg-orange-500 px-7 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-orange-400"
            >
              Explore All Designs
            </Link>
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex h-12 items-center rounded-lg border border-white/20 px-7 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:border-orange-500/60 hover:text-orange-400"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* SECTION J: FOOTER */}
      <footer className="bg-[#060b16]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-lg font-bold text-white">{brand.name}</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-400">
                Engineering designs for a more productive manufacturing future.
              </p>
              <p className="mt-4 flex items-center gap-1.5 text-xs text-neutral-500">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Secure digital downloads after purchase
              </p>
            </div>
            {footerNav.map((col) => (
              <div key={col.heading}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">
                  {col.heading}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-neutral-400 transition-colors hover:text-orange-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
            <p className="text-xs text-neutral-500">
              © {new Date().getFullYear()} {brand.name}. Demo catalogue — payment
              and download integrations pending configuration.
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
              {brand.tagline}
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({
  title,
  text,
  align = "center",
}: {
  title: string;
  text: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <h2
        className={`mx-auto max-w-3xl text-2xl font-extrabold tracking-tight sm:text-3xl ${
          align === "left" ? "" : "mx-auto"
        }`}
      >
        <span className="bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      <p
        className={`mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        {text}
      </p>
    </div>
  );
}
