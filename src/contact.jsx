import React from "react";
import { Mail, Phone } from "lucide-react";
import { useShop } from "./shop";
import { productBySlug } from "./data";

const email = "mndentech@yahoo.com";
const phones = ["01832067928", "01552320402"];
export function Contact() {
  const { href } = useShop();
  const pearl = productBySlug("pearl-bracket-set");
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
          Ask about an orthodontic product, a prescription or a catalogue
          specification. Include the product name so our team can help.
        </p>
        <div className="contact-channel">
          <Mail aria-hidden="true" size={20} />
          <div>
            <h2>Email us</h2>
            <a href={"mailto:" + email}>{email}</a>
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
          src={pearl.image}
          alt="Pearl bracket set in its original MN Dentech tray"
          width="513"
          height="266"
        />
        <figcaption>
          <span>Pearl Bracket Set</span>
          <a href={href("product/" + pearl.slug)}>View product</a>
        </figcaption>
      </figure>
    </section>
  );
}
