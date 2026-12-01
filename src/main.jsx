import React, { Component, Suspense, lazy, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { useRoute, ShopProvider } from "./shop";
import { concepts } from "./data";
import { Header, Footer, Empty } from "./ui";
import { Home, Categories } from "./home";
import "./style.css";
import "./studio.css";
import "./navigation.css";
const loadCatalogue = () => import("./catalogue");
const loadOrders = () => import("./orders");
function lazyPage(load, name) {
  return lazy(() => load().then((module) => ({ default: module[name] })));
}
const Catalogue = lazyPage(loadCatalogue, "Catalogue");
const Detail = lazyPage(loadCatalogue, "Detail");
const Cart = lazyPage(loadOrders, "Cart");
const Checkout = lazyPage(loadOrders, "Checkout");
const Orders = lazyPage(loadOrders, "Orders");
const Contact = lazyPage(() => import("./contact"), "Contact");
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <Empty
        title="Page could not load"
        text="Return to the catalogue to continue."
      />
    ) : (
      this.props.children
    );
  }
}
function App() {
  const { concept: raw, page, slug, query } = useRoute();
  const concept = Object.hasOwn(concepts, raw) ? raw : "studio";
  useEffect(() => {
    document.title =
      (page ? page.charAt(0).toUpperCase() + page.slice(1) + " · " : "") +
      concepts[concept] +
      " | MN Dentech";
  }, [page, concept]);
  const content = {
    "": <Home />,
    catalogue: <Catalogue slug={slug} query={query} />,
    categories: <Categories standalone />,
    product: <Detail slug={slug} />,
    contact: <Contact />,
    cart: <Cart />,
    checkout: <Checkout />,
    orders: <Orders slug={slug} placed={query.has("placed")} />,
  }[page] || (
    <Empty title="Page unavailable" text="Browse all orthodontic supplies." />
  );
  return (
    <ShopProvider key={concept} concept={concept}>
      <div className={"site " + concept}>
        <Header key={page} page={page} slug={slug} />
        <main tabIndex={-1} id="main-content" className="wrap">
          <Boundary key={location.hash}>
            <Suspense
              fallback={
                <p className="page" role="status">
                  Loading page…
                </p>
              }
            >
              {content}
            </Suspense>
          </Boundary>
        </main>
        <Footer page={page} slug={slug} />
      </div>
    </ShopProvider>
  );
}
createRoot(document.getElementById("root")).render(<App />);
