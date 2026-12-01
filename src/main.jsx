import React, { Component, Suspense, lazy, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { useRoute, ShopProvider } from "./shop";
import { Header, Footer, Empty } from "./ui";
import { StudioHome, Categories } from "./studio";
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
  const { page, slug, query } = useRoute();
  useEffect(() => {
    document.title =
      (page ? page.charAt(0).toUpperCase() + page.slice(1) + " · " : "") +
      "Precision Studio | MN Dentech";
  }, [page]);
  const content = {
    "": <StudioHome />,
    catalogue: <Catalogue slug={slug} query={query} />,
    categories: <Categories />,
    product: <Detail slug={slug} />,
    contact: <Contact slug={query.get("product")} />,
    cart: <Cart />,
    checkout: <Checkout />,
    orders: <Orders slug={slug} placed={query.has("placed")} />,
  }[page] || (
    <Empty title="Page unavailable" text="Browse all orthodontic supplies." />
  );
  return (
    <ShopProvider>
      <div className="site studio">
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
        <Footer />
      </div>
    </ShopProvider>
  );
}
createRoot(document.getElementById("root")).render(<App />);
