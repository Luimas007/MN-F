import React, { createContext, useContext, useEffect, useState } from "react";
import { exampleOrders, productBySlug } from "./data";
const Context = createContext(null);
export const useShop = () => useContext(Context);
export const path = (concept, page = "") =>
  "#/" + concept + (page ? "/" + page : "");
export function useRoute() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => {
      setHash(location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const [pathname, query] = hash.replace(/^#\/?/, "").split("?");
  const [concept = "studio", page = "", slug = ""] = pathname.split("/");
  return {
    concept: concept || "studio",
    page,
    slug,
    query: new URLSearchParams(query),
  };
}
export function ShopProvider({ concept, children }) {
  const key = "mn-demo-v1-" + concept;
  const [state, setState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(saved?.cart) && Array.isArray(saved?.orders))
        return saved;
    } catch {}
    return { cart: [], orders: exampleOrders };
  });
  const [toast, setToast] = useState(null);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [state, key]);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);
  function add(slug, qty = 1) {
    setState((s) => ({
      ...s,
      cart: s.cart.some((i) => i.slug === slug)
        ? s.cart.map((i) => (i.slug === slug ? { ...i, qty: i.qty + qty } : i))
        : [...s.cart, { slug, qty }],
    }));
    setToast({ name: productBySlug(slug).name });
  }
  function quantity(slug, qty) {
    setState((s) => ({
      ...s,
      cart: s.cart
        .map((i) => (i.slug === slug ? { ...i, qty } : i))
        .filter((i) => i.qty > 0),
    }));
  }
  function place(customer, delivery) {
    if (!state.cart.length) return;
    const id = "MN-" + crypto.randomUUID().slice(0, 8).toUpperCase();
    setState((s) => ({
      ...s,
      orders: [
        {
          id,
          date: new Date().toISOString(),
          stage: 0,
          customer,
          delivery,
          items: s.cart,
        },
        ...s.orders,
      ],
      cart: [],
    }));
    location.hash = path(concept, "orders/" + id + "?placed=1");
  }
  return (
    <Context.Provider
      value={{
        concept,
        href: (p) => path(concept, p),
        ...state,
        add,
        quantity,
        place,
      }}
    >
      {children}
      <div role="status" className={"toast " + (toast ? "visible" : "")}>
        {toast && (
          <>
            {toast.name} added{" "}
            <a href={path(concept, "cart")} onClick={() => setToast(null)}>
              View cart
            </a>
          </>
        )}
      </div>
    </Context.Provider>
  );
}
