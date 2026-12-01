import React, { createContext, useContext, useEffect, useState } from "react";
import { exampleOrders, productBySlug } from "./data";
const Context = createContext(null);
export const useShop = () => useContext(Context);
const href = (page = "") => "#/studio" + (page ? "/" + page : "");
const storageKey = "mn-demo-v1-studio";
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
  const [page = "", slug = ""] = pathname
    .replace(/^studio(?:\/|$)/, "")
    .split("/");
  return {
    page,
    slug,
    query: new URLSearchParams(query),
  };
}
export function ShopProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (Array.isArray(saved?.cart) && Array.isArray(saved?.orders))
        return saved;
    } catch {}
    return { cart: [], orders: exampleOrders };
  });
  const [toast, setToast] = useState(null);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {}
  }, [state]);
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
    location.hash = href("orders/" + id + "?placed=1");
  }
  return (
    <Context.Provider
      value={{
        href,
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
            <a href={href("cart")} onClick={() => setToast(null)}>
              View cart
            </a>
          </>
        )}
      </div>
    </Context.Provider>
  );
}
