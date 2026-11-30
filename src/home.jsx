import React from "react";
import { ArrowRight, ArrowUpRight, PackageCheck, Search } from "lucide-react";
import { families, products } from "./data";
import { useShop } from "./shop";
import { FamilyCard, ProductCard, SectionHead, Tag, Photo } from "./ui";
import { StudioHome } from "./studio";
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
  if (concept === "studio") return <StudioHome />;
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
      {concept === "fieldbook" ? <FieldHero /> : <WorkHero />}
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
