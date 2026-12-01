import React, { useState } from "react";
import { ArrowUpRight, Plus, ImageOff, Grid2X2 } from "lucide-react";
import { familyBySlug, money } from "./data";
import { useShop } from "./shop";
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
export function Header({ page, slug }) {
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
      <StudioHeader page={page} slug={slug}>
        <Brand />
      </StudioHeader>
    </>
  );
}
export function Footer() {
  const { href } = useShop();
  return (
    <footer>
      <div className="wrap">
        <Brand />
        <span>Orthodontic supply catalogue</span>
        <a href={href("catalogue")}>Catalogue</a>
        <a href={href("orders")}>Orders</a>
        <a href={href("contact")}>Contact us</a>
        <small>Demo store</small>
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
        <p className="card-spec">
          {Object.values(p.specifications)
            .filter((value) => typeof value === "string")
            .slice(0, 2)
            .join(" · ")}
        </p>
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
