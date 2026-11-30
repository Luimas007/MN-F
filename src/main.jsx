import React, { Component, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { useRoute, ShopProvider } from "./shop";
import { concepts } from "./data";
import { Header, Footer, Empty } from "./ui";
import { Catalogue, Detail } from "./catalogue";
import { Cart, Checkout, Orders } from "./orders";
import { Home, Categories } from "./home";
import "./style.css";
import "./studio.css";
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
          <Boundary key={location.hash}>{content}</Boundary>
        </main>
        <Footer page={page} slug={slug} />
      </div>
    </ShopProvider>
  );
}
createRoot(document.getElementById("root")).render(<App />);
