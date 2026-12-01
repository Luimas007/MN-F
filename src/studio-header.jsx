import React, { useEffect, useRef, useState } from "react";
import {
  ContactRound,
  Grid2X2,
  Menu,
  Package,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { families } from "./data";
import { useShop } from "./shop";

export function StudioHeader({ page, slug, children }) {
  const { href, cart } = useShop();
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const count = cart.reduce((total, item) => total + item.qty, 0);
  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 901px)");
    const resized = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", resized);
    return () => desktop.removeEventListener("change", resized);
  }, [open]);
  function search(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("q").trim();
    setOpen(false);
    const dest = href(
      query
        ? "catalogue?q=" + encodeURIComponent(query)
        : "catalogue?focus=search",
    );
    location.hash = dest;
    if (!query)
      document.querySelector('[aria-label="Search products"]')?.focus();
  }
  function navLink(to, label, active, icon) {
    return (
      <a
        key={to}
        href={href(to)}
        aria-current={active ? "page" : undefined}
        onClick={() => setOpen(false)}
      >
        {icon}
        {label}
      </a>
    );
  }
  return (
    <header
      className="supply-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="studio-shell supply-mast">
        {children}
        <form className="mast-search" role="search" onSubmit={search}>
          <button type="submit" aria-label="Search catalogue">
            <Search size={19} />
          </button>
          <input
            type="search"
            name="q"
            aria-label="Search the catalogue"
            placeholder="Search brackets, archwires, supplies…"
            autoComplete="off"
          />
        </form>
        <div className="mast-tools">
          <a href={href("orders")} className="mast-orders" aria-label="Orders">
            <Package size={18} />
            Orders
          </a>
          <a
            href={href("cart")}
            className="mast-cart"
            aria-label={"Cart, " + count + " items"}
          >
            <ShoppingBag size={18} />
            <span>Cart</span>
            <b>{count}</b>
          </a>
          <button
            ref={trigger}
            className="mast-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="supply-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <div
        className={"supply-nav-shell" + (open ? " is-open" : "")}
        id="supply-navigation"
      >
        <nav
          className="supply-nav studio-shell"
          aria-label="Product navigation"
        >
          {navLink(
            "catalogue",
            "All products",
            page === "catalogue" && !slug,
            <Grid2X2 size={15} />,
          )}
          {families.map((f) =>
            navLink(
              "catalogue/" + f.slug,
              f.name,
              page === "catalogue" && slug === f.slug,
            ),
          )}
          <a
            className="mobile-orders"
            href={href("orders")}
            onClick={() => setOpen(false)}
          >
            <Package size={16} />
            Orders
          </a>
          {navLink(
            "contact",
            "Contact us",
            page === "contact",
            <ContactRound size={16} />,
          )}
        </nav>
      </div>
    </header>
  );
}
