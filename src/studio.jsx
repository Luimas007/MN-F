import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Focus, X } from "lucide-react";
import { families, products, productBySlug } from "./data";
import { useShop } from "./shop";
import { ProductCard } from "./ui";

const bracket = productBySlug("twin-bracket-system");
const views = ["Tie wings", "Mesh base"];

function BracketInspection({ onClose, returnFocus }) {
  const dialog = useRef(null);
  const [view, setView] = useState(0);
  const { href } = useShop();
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = overflow;
      returnFocus.current?.focus({ preventScroll: true });
    };
  }, [returnFocus]);
  const image = bracket.images[view];
  return (
    <dialog
      className="inspection"
      ref={dialog}
      aria-labelledby="inspection-heading"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <div className="inspection-inner">
        <div className="inspection-top">
          <span className="studio-label">Product inspection</span>
          <button
            aria-label="Close inspection"
            onClick={() => dialog.current.close()}
          >
            <X size={20} />
          </button>
        </div>
        <h2 id="inspection-heading">{bracket.name}</h2>
        <figure>
          <img src={image.src} alt={image.alt} />
          <figcaption aria-live="polite">{views[view]}</figcaption>
        </figure>
        <div className="inspection-actions">
          <div className="view-controls">
            <button
              aria-label="Previous view"
              onClick={() => setView((view + views.length - 1) % views.length)}
            >
              <ChevronLeft />
            </button>
            <span>
              {view + 1} / {views.length}
            </span>
            <button
              aria-label="Next view"
              onClick={() => setView((view + 1) % views.length)}
            >
              <ChevronRight />
            </button>
          </div>
          <a href={href("product/" + bracket.slug)}>Product details</a>
        </div>
      </div>
    </dialog>
  );
}

function StudioFeature() {
  const { href } = useShop();
  const [inspect, setInspect] = useState(false);
  const inspectButton = useRef(null);
  return (
    <section className="studio-feature" aria-labelledby="studio-title">
      <div className="studio-stage">
        <picture className="studio-art">
          <source
            media="(max-width: 650px)"
            srcSet="/assets/studio-bracket-small.webp"
          />
          <img
            src="/assets/studio-bracket.webp"
            alt="Illustrative macro study of a stainless steel twin bracket on an archwire"
            width="1536"
            height="1024"
            fetchPriority="high"
          />
        </picture>
        <div className="studio-shell stage-interior">
          <div className="studio-copy">
            <div className="studio-kicker">
              <span className="studio-rule" />
              Precision Studio <span className="kicker-slash">/</span>{" "}
              Orthodontics
            </div>
            <h1 id="studio-title">
              The twin <br />
              bracket<span>.</span>
            </h1>
            <p>
              Four tie wings. One precisely defined slot. Explore the stainless
              steel bracket at the centre of a fixed appliance.
            </p>
            <div className="studio-actions">
              <a className="studio-primary" href={href("catalogue")}>
                Browse catalogue
              </a>
              <a
                className="studio-secondary"
                href={href("product/" + bracket.slug)}
              >
                View product
              </a>
            </div>
          </div>
          <button
            ref={inspectButton}
            className="inspect-trigger"
            onClick={() => setInspect(true)}
          >
            <Focus size={17} strokeWidth={1.5} />
            Inspect bracket
          </button>
        </div>
      </div>
      <div className="studio-strip">
        <div className="studio-shell studio-strip-inner">
          <span className="strip-title">
            <span className="studio-rule" />
            System specifications
          </span>
          <dl>
            {Object.entries(bracket.specifications).map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {inspect && (
        <BracketInspection
          returnFocus={inspectButton}
          onClose={() => setInspect(false)}
        />
      )}
    </section>
  );
}

export function StudioHome() {
  const { href } = useShop();
  return (
    <div className="studio-home">
      <StudioFeature />
      <div className="studio-shell">
        <section className="studio-families" aria-labelledby="families-heading">
          <div className="studio-heading">
            <h2 id="families-heading">
              Product families<span>.</span>
            </h2>
            <a href={href("categories")}>All categories</a>
          </div>
          <div className="studio-index">
            {families.map((f) => {
              const count = products.filter(
                (p) => p.category === f.slug,
              ).length;
              return (
                <a
                  className="studio-family familycard"
                  href={href("catalogue/" + f.slug)}
                  key={f.slug}
                >
                  <span className="family-text">
                    <small>
                      {count} {count === 1 ? "product" : "products"}
                    </small>
                    <strong>{f.title}</strong>
                  </span>
                  <img loading="lazy" src={f.image} alt="" />
                </a>
              );
            })}
          </div>
        </section>
        <section
          className="studio-featured"
          aria-labelledby="selection-heading"
        >
          <div className="studio-heading">
            <h2 id="selection-heading">
              Practice essentials<span>.</span>
            </h2>
            <a href={href("catalogue")}>Full catalogue</a>
          </div>
          <div className="productgrid">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
