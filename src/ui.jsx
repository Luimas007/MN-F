import React, { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Layers3,
  Search,
  ShoppingBag,
  Package,
  Menu,
  X,
  Plus,
  ImageOff,
  Grid2X2,
  Boxes,
} from "lucide-react";
import { concepts, familyBySlug, money } from "./data";
import { useShop, path } from "./shop";
import { StudioHeader } from "./studio-header";
export function Photo({ src, alt, className = "", priority = false }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className={"missing " + className}>
      <ImageOff size={24} />
      Image unavailable
    </span>
  ) : (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailed(true)}
    />
  );
}
export function Tag({ children }) {
  return (
    <div className="eyebrow">
      <i />
      {children}
    </div>
  );
}
export function Brand() {
  const { href } = useShop();
  return (
    <a href={href("")} className="brand" aria-label="MN Dentech home">
      <img src="/assets/logo.svg" alt="M.N. Dentech Ltd." />
    </a>
  );
}
function ConceptSwitch({ nextPage }) {
  const { concept } = useShop();
  return (
    <label className="switch">
      <Layers3 size={14} />
      <select
        aria-label="Design concept"
        value={concept}
        onChange={(e) => {
          location.hash = path(e.target.value, nextPage);
        }}
      >
        {Object.entries(concepts).map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
      <ChevronDown size={13} />
    </label>
  );
}
export function Header({ page, slug }) {
  const { concept, href, cart } = useShop();
  const [menu, setMenu] = useState(false);
  const nextPage =
    page === "orders"
      ? "orders"
      : [page, slug].filter(Boolean).join("/") +
        (location.hash.includes("?") ? "?" + location.hash.split("?")[1] : "");
  const links = [
    ["", "Home"],
    ["catalogue", "Catalogue"],
    ["categories", "Categories"],
  ];
  return (
    <>
      <a
        className="skip"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("main")?.focus();
        }}
      >
        Skip to content
      </a>
      {concept === "studio" ? (
        <StudioHeader page={page} slug={slug}>
          <Brand />
        </StudioHeader>
      ) : (
        <>
          <div className="topbar">
            <div className="wrap">
              <span className="topline">
                <Boxes size={15} /> Professional orthodontic supplies
              </span>
              <ConceptSwitch nextPage={nextPage} />
            </div>
          </div>
          <header>
            <div className="wrap navrow">
              <Brand />
              <nav
                className={menu ? "opened" : ""}
                aria-label="Main navigation"
              >
                {links.map(([p, label]) => (
                  <a
                    key={p}
                    className={page === p ? "active" : ""}
                    aria-current={page === p ? "page" : undefined}
                    href={href(p)}
                    onClick={() => setMenu(false)}
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <div className="navtools">
                <a
                  href={href("catalogue?focus=search")}
                  aria-label="Search catalogue"
                >
                  <Search />
                </a>
                <a
                  href={href("orders")}
                  aria-label="Orders"
                  className="orderlink"
                >
                  <Package />
                  <span>Orders</span>
                </a>
                <a
                  className="cartlink"
                  href={href("cart")}
                  aria-label={
                    "Cart, " + cart.reduce((s, i) => s + i.qty, 0) + " items"
                  }
                >
                  <ShoppingBag />
                  <span>Cart</span>
                  <b>{cart.reduce((s, i) => s + i.qty, 0)}</b>
                </a>
                <button
                  aria-label="Toggle navigation"
                  aria-expanded={menu}
                  className="hamburger"
                  onClick={() => setMenu(!menu)}
                >
                  {menu ? <X /> : <Menu />}
                </button>
              </div>
            </div>
          </header>
        </>
      )}
    </>
  );
}
export function Footer({ page, slug }) {
  const { href, concept } = useShop();
  return (
    <footer>
      <div className="wrap">
        <Brand />
        <span>Orthodontic supply catalogue</span>
        <a href={href("catalogue")}>Catalogue</a>
        <a href={href("orders")}>Orders</a>
        {concept === "studio" && <a href={href("contact")}>Contact us</a>}
        {concept === "studio" ? (
          <div className="studio-footer-tools">
            <small>Demo store</small>
            <ConceptSwitch
              nextPage={
                page === "orders"
                  ? "orders"
                  : [page, slug].filter(Boolean).join("/")
              }
            />
          </div>
        ) : (
          <small>{concepts[concept]} · Demo store</small>
        )}
      </div>
    </footer>
  );
}
export function ProductCard({ p }) {
  const { href, add } = useShop();
  return (
    <article className="productcard">
      <a href={href("product/" + p.slug)} className="productpic">
        <Photo src={p.image} alt={p.name} />
      </a>
      <div className="productbody">
        <small>{familyBySlug(p.category).name}</small>
        <a href={href("product/" + p.slug)}>
          <h3>{p.name}</h3>
        </a>
        <div className="cardfoot">
          <strong>{money(p.price)}</strong>
          <button
            className="round"
            aria-label={"Add " + p.name + " to cart"}
            onClick={() => add(p.slug)}
          >
            <Plus size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
export function FamilyCard({ f }) {
  const { href } = useShop();
  return (
    <a href={href("catalogue/" + f.slug)} className="familycard">
      <div className="familypic">
        <Photo src={f.image} alt="" />
      </div>
      <div>
        <h3>{f.name}</h3>
        <ArrowUpRight size={15} />
      </div>
    </a>
  );
}
export function SectionHead({ tag, title, to, label }) {
  const { href } = useShop();
  return (
    <div className="sectionhead">
      <div>
        <Tag>{tag}</Tag>
        <h2>{title}</h2>
      </div>
      {to && (
        <a className="textlink" href={href(to)}>
          {label}
          <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  );
}
export function Empty({ title, text }) {
  const { href } = useShop();
  return (
    <div className="empty">
      <Grid2X2 />
      <h2>{title}</h2>
      <p>{text}</p>
      <a className="btn" href={href("catalogue")}>
        Browse catalogue
      </a>
    </div>
  );
}
