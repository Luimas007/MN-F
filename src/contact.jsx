import React from "react";
import { Mail, Phone } from "lucide-react";
import { useShop } from "./shop";
import { productBySlug } from "./data";

const email = "mndentech@yahoo.com";
const phones = ["01832067928", "01552320402"];
export function Contact({ slug }) {
  const { href } = useShop();
  const subjectProduct = productBySlug(slug);
  const featured = subjectProduct || productBySlug("pearl-bracket-set");
  const mailbox =
    "mailto:" +
    email +
    (subjectProduct
      ? "?subject=" +
        encodeURIComponent("Product enquiry — " + subjectProduct.name)
      : "");
  return (
    <section className="contact-page">
      <div className="contact-copy">
        <a className="contact-home" href={href("")}>
          MN Dentech home
        </a>
        <h1>
          Contact us<span>.</span>
        </h1>
        <p>
          {subjectProduct
            ? "Ask our team about " +
              subjectProduct.name +
              ". The product name will be included in your email subject."
            : "Ask about an orthodontic product, a prescription or a catalogue specification. Include the product name so our team can help."}
        </p>
        <div className="contact-channel">
          <Mail aria-hidden="true" size={20} />
          <div>
            <h2>Email us</h2>
            <a href={mailbox}>{email}</a>
          </div>
        </div>
        <div className="contact-channel">
          <Phone aria-hidden="true" size={20} />
          <div>
            <h2>Call us</h2>
            {phones.map((number) => (
              <a key={number} href={"tel:+880" + number.slice(1)}>
                {number}
              </a>
            ))}
          </div>
        </div>
      </div>
      <figure className="contact-study">
        <img className="contact-mark" src="/assets/logo-mark.svg" alt="" />
        <img
          className="contact-product"
          src={featured.image}
          alt={featured.images[0].alt}
          width="513"
          height="266"
        />
        <figcaption>
          <span>{featured.name}</span>
          <a href={href("product/" + featured.slug)}>View product</a>
        </figcaption>
      </figure>
    </section>
  );
}
