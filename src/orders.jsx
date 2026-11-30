import React, { useState } from "react";
import { Trash2, Check, Package, ChevronRight } from "lucide-react";
import { useShop } from "./shop";
import { money, productBySlug, steps } from "./data";
import { Stepper } from "./catalogue";
import { Tag, Empty, Photo } from "./ui";
const total = (items) =>
  items.reduce((sum, i) => sum + productBySlug(i.slug).price * i.qty, 0);
function Summary({ items, delivery, children }) {
  return (
    <aside className="summary">
      <h2>Order summary</h2>
      <div>
        <span>Subtotal</span>
        <b>{money(total(items))}</b>
      </div>
      <div>
        <span>Delivery</span>
        <b>{money(delivery)}</b>
      </div>
      <div className="total">
        <strong>Total</strong>
        <strong>{money(total(items) + delivery)}</strong>
      </div>
      {children}
    </aside>
  );
}
function Items({ items, edit = false }) {
  const { href, quantity } = useShop();
  return (
    <div className="lineitems">
      {items.map((i) => {
        const p = productBySlug(i.slug);
        return (
          <article key={i.slug}>
            <a className="linepic" href={href("product/" + i.slug)}>
              <Photo src={p.image} alt={p.name} />
            </a>
            <div className="lineinfo">
              <a href={href("product/" + i.slug)}>
                <strong>{p.name}</strong>
              </a>
              <small>{money(p.price)} each</small>
              {edit ? (
                <Stepper
                  qty={i.qty}
                  name={p.name}
                  onChange={(n) => quantity(i.slug, n)}
                />
              ) : (
                <span>Quantity {i.qty}</span>
              )}
            </div>
            <div className="linetotal">
              <b>{money(i.qty * p.price)}</b>
              {edit && (
                <button
                  aria-label={"Remove " + p.name}
                  onClick={() => quantity(i.slug, 0)}
                >
                  <Trash2 size={17} />
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function Cart() {
  const { href, cart } = useShop();
  return (
    <section className="page">
      <Tag>Practice orders</Tag>
      <h1>Shopping cart</h1>
      {cart.length ? (
        <div className="purchase">
          <Items items={cart} edit />
          <Summary items={cart} delivery={5}>
            <a className="btn" href={href("checkout")}>
              Continue to checkout
            </a>
          </Summary>
        </div>
      ) : (
        <Empty
          title="Your cart is empty"
          text="Add a product to begin a practice order."
        />
      )}
    </section>
  );
}
const fields = [
  ["name", "Full name", "name", "Alex Morgan"],
  ["email", "Email address", "email", "alex@example.com"],
  ["clinic", "Clinic name", "organization", "Garden Dental Practice"],
  ["address", "Street address", "street-address", "24 Garden Road"],
  ["city", "City", "address-level2", "Dhaka"],
  ["postcode", "Postal code", "postal-code", "1205"],
];
export function Checkout() {
  const { cart, place } = useShop();
  const [delivery, setDelivery] = useState(5);
  if (!cart.length)
    return (
      <Empty
        title="Your cart is empty"
        text="Choose a product before checking out."
      />
    );
  return (
    <section className="page">
      <Tag>Practice orders</Tag>
      <h1>Checkout</h1>
      <form
        className="purchase"
        onSubmit={(e) => {
          e.preventDefault();
          place(Object.fromEntries(new FormData(e.currentTarget)), delivery);
        }}
      >
        <div className="formpanel">
          <h2>Customer & delivery</h2>
          <p>Sample details are filled in for this demo order.</p>
          <div className="formgrid">
            {fields.map(([name, label, auto, value]) => (
              <label key={name}>
                {label}
                <input
                  name={name}
                  autoComplete={auto}
                  defaultValue={value}
                  type={name === "email" ? "email" : "text"}
                  required
                  pattern={name === "email" ? undefined : ".*\\S.*"}
                />
              </label>
            ))}
          </div>
          <label>
            Delivery method
            <select
              value={delivery}
              onChange={(e) => setDelivery(Number(e.target.value))}
            >
              <option value="5">Standard delivery · $5.00</option>
              <option value="12">Priority delivery · $12.00</option>
            </select>
          </label>
        </div>
        <Summary items={cart} delivery={delivery}>
          {cart.map((i) => (
            <small key={i.slug}>
              {i.qty} × {productBySlug(i.slug).name}
            </small>
          ))}
          <button className="btn">Place demo order</button>
          <small>No payment is collected.</small>
        </Summary>
      </form>
    </section>
  );
}
export function Orders({ slug, placed }) {
  const { orders, href } = useShop();
  const o = orders.find((o) => o.id === slug);
  if (slug && !o)
    return (
      <Empty
        title="Order unavailable"
        text="This order could not be found in this concept."
      />
    );
  if (o)
    return (
      <section className="page">
        <a href={href("orders")} className="textlink">
          All orders
        </a>
        <div className="statusbanner">
          <Check size={17} />
          {placed ? "Demo order placed" : steps[o.stage]}
        </div>
        <h1>Order {o.id}</h1>
        <p>
          {new Date(o.date).toLocaleDateString(undefined, {
            dateStyle: "long",
          })}{" "}
          · {o.customer.name}
        </p>
        <ol className="tracking">
          {steps.map((s, i) => (
            <li className={i <= o.stage ? "done" : ""} key={s}>
              <span>{i <= o.stage ? <Check size={15} /> : i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <div className="purchase">
          <div>
            <Items items={o.items} />
            <h2 className="subhead">Deliver to</h2>
            <p>
              {[
                o.customer.name,
                o.customer.clinic,
                o.customer.address,
                o.customer.city,
                o.customer.postcode,
              ]
                .filter(Boolean)
                .join(", ")}
            </p>
          </div>
          <Summary items={o.items} delivery={o.delivery} />
        </div>
      </section>
    );
  return (
    <section className="page">
      <Tag>Practice account</Tag>
      <h1>Order history</h1>
      <div className="orderlist">
        {orders.map((o) => (
          <a key={o.id} href={href("orders/" + o.id)}>
            <Package />
            <div>
              <strong>{o.id}</strong>
              <small>
                {new Date(o.date).toLocaleDateString(undefined, {
                  dateStyle: "medium",
                })}{" "}
                · {o.items.reduce((n, i) => n + i.qty, 0)} items
              </small>
            </div>
            <span className="status">{steps[o.stage]}</span>
            <b>{money(total(o.items) + o.delivery)}</b>
            <ChevronRight size={17} />
          </a>
        ))}
      </div>
    </section>
  );
}
