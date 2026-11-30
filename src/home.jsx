import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers3,
  SlidersHorizontal,
  PackageCheck,
  ScanLine,
  Search,
  ListFilter,
} from "lucide-react";
import { families, products } from "./data";
import { useShop } from "./shop";
import { FamilyCard, ProductCard, SectionHead, Tag, Photo } from "./ui";
const slides = [
  {
    lead: "Precision tools.",
    accent: "Confident smiles.",
    copy: "Explore orthodontic brackets, archwires, and clinical essentials for your practice.",
    image: "hero",
    caption: "Fixed appliance system",
    label: "Orthodontic collection",
    to: "catalogue",
    button: "Explore catalogue",
  },
  {
    lead: "Explore the",
    accent: "bracket collection.",
    copy: "Compare bracket families, prescriptions, and slot sizes for your next practice order.",
    image: "bracket-hero",
    caption: "Twin bracket detail",
    label: "Bracket collection",
    to: "catalogue/brackets",
    button: "Explore brackets",
  },
  {
    lead: "Find your",
    accent: "arch form.",
    copy: "Browse preformed archwires by material, cross-section, and dimensions.",
    image: "archwires",
    caption: "Preformed archwires",
    label: "Archwire collection",
    to: "catalogue/archwires",
    button: "Explore archwires",
  },
];
function StudioHero() {
  const { href } = useShop();
  const [idx, setIdx] = useState(0);
  const s = slides[idx];
  return (
    <section className={"hero slide-" + idx} aria-label="Featured collection">
      <div className="heroimage">
        <Photo
          key={s.image}
          src={"/assets/" + s.image + ".webp"}
          alt={s.caption}
          priority
        />
      </div>
      <div className="herocopy">
        <Tag>{s.label}</Tag>
        <h1>
          {s.lead}
          <br />
          <em>{s.accent}</em>
        </h1>
        <p>{s.copy}</p>
        <a className="btn" href={href(s.to)}>
          {s.button}
          <ArrowRight size={17} />
        </a>
      </div>
      <div className="herocontrols">
        <button
          className="round"
          aria-label="Previous collection"
          onClick={() => setIdx((idx + 2) % 3)}
        >
          <ChevronLeft size={16} />
        </button>
        <span className="slidecount">
          0{idx + 1}
          <i />
          03
        </span>
        <button
          className="round"
          aria-label="Next collection"
          onClick={() => setIdx((idx + 1) % 3)}
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="herocaption">
        <ScanLine size={15} />
        {s.caption}
      </div>
    </section>
  );
}
function FieldHero() {
  const { href } = useShop();
  return (
    <section className="fieldhero">
      <div className="fieldtitle">
        <Tag>Orthodontic fieldbook</Tag>
        <h1>
          The bracket
          <br />
          <em>edition.</em>
        </h1>
        <p>
          A closer look at fixed appliance systems, from the bracket base to the
          archwire slot.
        </p>
        <a className="btn" href={href("catalogue/brackets")}>
          Open the collection <ArrowUpRight size={17} />
        </a>
      </div>
      <figure>
        <Photo
          src="/assets/bracket-hero.webp"
          alt="Metal orthodontic bracket detail"
          priority
        />
        <figcaption>Plate 01 &nbsp; / &nbsp; Twin bracket</figcaption>
      </figure>
      <div className="fieldindex">
        <b>Collection index</b>
        {families.map((f) => (
          <a key={f.slug} href={href("catalogue/" + f.slug)}>
            {f.name}
            <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </section>
  );
}
function WorkHero() {
  const { href, orders } = useShop();
  return (
    <section className="workhero">
      <div>
        <Tag>Clinic workbench</Tag>
        <h1>Practice supply desk</h1>
        <p>
          Find materials by family, product name, or technical specification.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            location.hash = href(
              "catalogue?q=" +
                encodeURIComponent(new FormData(e.currentTarget).get("q")),
            );
          }}
        >
          <Search size={20} />
          <input
            name="q"
            aria-label="Search practice supplies"
            placeholder="Search products or specifications…"
          />
          <button>Search</button>
        </form>
      </div>
      <aside>
        <PackageCheck />
        <small>Most recent order</small>
        <strong>{orders[0]?.id}</strong>
        <a href={href("orders/" + orders[0]?.id)}>
          Open order details <ArrowUpRight size={16} />
        </a>
      </aside>
    </section>
  );
}
export function Categories({ standalone = false }) {
  return (
    <section className="section">
      <SectionHead
        tag="Product families"
        title={standalone ? "All categories" : "Shop by category"}
        to={standalone ? undefined : "categories"}
        label="View all categories"
      />
      <div className="familygrid">
        {families.map((f) => (
          <FamilyCard key={f.slug} f={f} />
        ))}
      </div>
    </section>
  );
}
export function Home() {
  const { concept, href } = useShop();
  const popular = (
    <section className="section">
      <SectionHead
        tag="Popular in practice"
        title={concept === "workbench" ? "Quick order" : "Featured products"}
        to="catalogue"
        label="View catalogue"
      />
      <div className="productgrid">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
  return (
    <>
      {concept === "studio" ? (
        <StudioHero />
      ) : concept === "fieldbook" ? (
        <FieldHero />
      ) : (
        <WorkHero />
      )}
      {concept === "studio" && (
        <div className="services">
          {[
            [Layers3, "Specialist range", "Six orthodontic product families"],
            [
              SlidersHorizontal,
              "Technical specifications",
              "Compare materials and dimensions",
            ],
            [PackageCheck, "Practice ordering", "Shop and track your supplies"],
          ].map(([Icon, title, text]) => (
            <div key={title}>
              <Icon />
              <div>
                <b>{title}</b>
                <small>{text}</small>
              </div>
            </div>
          ))}
        </div>
      )}
      {concept === "workbench" ? (
        <>
          {popular}
          <Categories />
        </>
      ) : (
        <>
          <Categories />
          {popular}
        </>
      )}
      <aside className="promo">
        <div>
          <Tag>Collection spotlight</Tag>
          <h2>Explore the archwire collection</h2>
        </div>
        <a className="btn" href={href("catalogue/archwires")}>
          Shop archwires <ArrowRight size={16} />
        </a>
      </aside>
    </>
  );
}
