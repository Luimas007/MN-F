import React, { useEffect, useRef, useState } from "react";
import {
  Search,
  X,
  SlidersHorizontal,
  Plus,
  Minus,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";
import {
  products,
  families,
  familyBySlug,
  productBySlug,
  money,
  specificationValues,
} from "./data";
import { useShop } from "./shop";
import { Empty, Photo, ProductCard, Tag, SectionHead } from "./ui";
export function Catalogue({ slug, query }) {
  const { href } = useShop();
  const family = familyBySlug(slug);
  const [term, setTerm] = useState(query.get("q") || "");
  const [spec, setSpec] = useState("");
  const [sort, setSort] = useState(query.get("sort") || "featured");
  const ref = useRef(null);
  useEffect(() => {
    if (query.get("focus") === "search") ref.current?.focus();
  }, [query.get("focus")]);
  if (slug && !family)
    return (
      <Empty
        title="Category unavailable"
        text="Explore the other product families."
      />
    );
  const group = products.filter((p) => !slug || p.category === slug);
  const specs = [
    ...new Set(group.flatMap((p) => specificationValues(p.specifications))),
  ].sort();
  const visible = group.filter(
    (p) =>
      (!spec || specificationValues(p.specifications).includes(spec)) &&
      [
        p.name,
        p.brand,
        p.description,
        familyBySlug(p.category).title,
        ...Object.keys(p.specifications),
        ...specificationValues(p.specifications),
      ]
        .join(" ")
        .toLowerCase()
        .includes(term.trim().toLowerCase()),
  );
  if (sort === "low" || sort === "high")
    visible.sort((a, b) => (a.price - b.price) * (sort === "low" ? 1 : -1));
  if (sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name));
  return (
    <section className="page">
      <Tag>Product discovery</Tag>
      <h1>{family?.title || "Product catalogue"}</h1>
      <div className="cataloguelayout">
        <aside className="filters">
          <h2>
            <SlidersHorizontal size={18} /> Filters
          </h2>
          <label>
            Product category
            <select
              value={slug || ""}
              onChange={(e) => {
                const params = new URLSearchParams();
                if (term) params.set("q", term);
                if (sort !== "featured") params.set("sort", sort);
                location.hash = href(
                  "catalogue" +
                    (e.target.value ? "/" + e.target.value : "") +
                    (params.size ? "?" + params : ""),
                );
              }}
            >
              <option value="">All categories</option>
              {families.map((f) => (
                <option value={f.slug} key={f.slug}>
                  {f.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Specification
            <select value={spec} onChange={(e) => setSpec(e.target.value)}>
              <option value="">All specifications</option>
              {specs.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          {(term || spec || slug || sort !== "featured") && (
            <button
              className="subtle"
              onClick={() => {
                setTerm("");
                setSpec("");
                setSort("featured");
                if (slug) location.hash = href("catalogue");
              }}
            >
              Clear filters
            </button>
          )}
        </aside>
        <div>
          <div className="searchbox">
            <Search size={18} />
            <input
              aria-label="Search products"
              ref={ref}
              placeholder="Search by product or specification…"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
            {term && (
              <button aria-label="Clear search" onClick={() => setTerm("")}>
                <X size={17} />
              </button>
            )}
          </div>
          <div className="resultsbar">
            <span aria-live="polite">{visible.length} products</span>
            <label>
              Sort by{" "}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price, low to high</option>
                <option value="high">Price, high to low</option>
                <option value="name">Name, A–Z</option>
              </select>
            </label>
          </div>
          {visible.length ? (
            <div className="productgrid">
              {visible.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <Search />
              <h2>No matching products</h2>
              <p>Try another search or clear your filters.</p>
              <button
                className="btn"
                onClick={() => {
                  setTerm("");
                  setSpec("");
                }}
              >
                Reset search
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
export function Stepper({ qty, onChange, name }) {
  return (
    <div className="stepper">
      <button
        aria-label={"Decrease " + name + " quantity"}
        disabled={qty <= 1}
        onClick={() => onChange(qty - 1)}
      >
        <Minus size={15} />
      </button>
      <span aria-label="Quantity">{qty}</span>
      <button
        aria-label={"Increase " + name + " quantity"}
        onClick={() => onChange(qty + 1)}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
function SpecificationValue({ value }) {
  if (Array.isArray(value))
    return value.map((item, index) => (
      <React.Fragment key={index}>
        {index > 0 && ", "}
        <SpecificationValue value={item} />
      </React.Fragment>
    ));
  if (value && typeof value === "object")
    return (
      <dl className="specs">
        {Object.entries(value).map(([key, item]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>
              <SpecificationValue value={item} />
            </dd>
          </div>
        ))}
      </dl>
    );
  return String(value ?? "");
}
export function Detail({ slug }) {
  const { href, add } = useShop();
  const p = productBySlug(slug);
  const [qty, setQty] = useState(1);
  const [selected, select] = useState(0);
  if (!p)
    return (
      <Empty
        title="Product unavailable"
        text="Browse the catalogue to find a product family."
      />
    );
  const family = familyBySlug(p.category);
  const gallery = p.images;
  const companionFamilies = {
    brackets: ["archwires", "elastomerics"],
    archwires: ["brackets", "bands"],
    bands: ["archwires", "brackets"],
    elastomerics: ["brackets", "archwires"],
    attachments: ["chains", "elastomerics"],
    chains: ["attachments", "brackets"],
  };
  const peers = products.filter(
    (x) => x.category === p.category && x.slug !== slug,
  );
  const companions = companionFamilies[p.category].map((category) =>
    products.find((x) => x.category === category),
  );
  const related = [
    ...new Set([
      ...peers.slice(0, 2),
      ...companions,
      ...products.filter((x) => x.slug !== slug),
    ]),
  ].slice(0, 4);
  return (
    <section className="page">
      <div className="crumb">
        <a href={href("catalogue")}>Catalogue</a>
        <ChevronRight size={13} />
        <a href={href("catalogue/" + p.category)}>{family.name}</a>
      </div>
      <div className="detail">
        <div>
          <div className="detailphoto">
            <Photo
              key={selected}
              src={gallery[selected].src}
              alt={gallery[selected].alt}
              priority
            />
          </div>
          {gallery.length > 1 && (
            <div className="thumbs">
              {gallery.map((g, i) => (
                <button
                  key={g.src}
                  aria-pressed={selected === i}
                  aria-label={g.alt}
                  onClick={() => select(i)}
                >
                  <img src={g.src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <Tag>{family.name}</Tag>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <strong className="detailprice">{money(p.price)}</strong>
          <div className="buyline">
            <Stepper qty={qty} onChange={setQty} name={p.name} />
            <button className="btn" onClick={() => add(p.slug, qty)}>
              <ShoppingBag size={17} />
              Add to cart
            </button>
          </div>
          <h2 className="subhead">Technical specifications</h2>
          <dl className="specs">
            {Object.entries(p.specifications).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>
                  <SpecificationValue value={v} />
                </dd>
              </div>
            ))}
          </dl>
          <a
            className="product-enquiry"
            href={href("contact?product=" + p.slug)}
          >
            Ask about this product
          </a>
        </div>
      </div>
      <div className="section">
        <SectionHead
          tag="Product recommendations"
          title="Related & complementary"
        />
        <div className="productgrid">
          {related.map((x) => (
            <ProductCard key={x.slug} p={x} />
          ))}
        </div>
      </div>
    </section>
  );
}
