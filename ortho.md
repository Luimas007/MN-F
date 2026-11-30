# Ortho — Frontend Project Brief

## 1. Project objective

Build a clean, professional, responsive product catalogue for an orthodontic supply business. The website should help orthodontists, dentists, clinics and other visitors discover products, understand their purpose, examine photographs and review technical specifications.

This is a **product discovery catalogue, not an e-commerce store**. A product represents a catalogue model or family, not an individual sellable configuration. There are no SKUs, prices, stock indicators, carts, checkouts or customer accounts in the current scope.

## 2. Product range

The supplied catalogue includes the following product families. These are illustrative browsing categories, not a finalized category hierarchy.

| Product family | Typical information to display |
|---|---|
| Brackets | Slot sizes, prescriptions, hook configurations, marking options |
| Molar bands and buccal tubes | Tooth compatibility, size systems, attachment configurations |
| Archwires | Material, cross-section, diameter, rectangular dimensions, arch form |
| Elastomerics | Colours, force ratings, diameters, spool lengths |
| Bondable attachments and buttons | Shapes, base designs, attachment types |
| Traction chains and other accessories | Dimensions, configurations, application photographs |

Products may have different specifications even within the same category. Do not assume that every product has a material, size, brand or other particular property.

## 3. Frontend scope

| View | Purpose |
|---|---|
| Catalogue landing | Introduce the product range and provide clear category navigation. |
| Category / product listing | Browse categories and subcategories; display product cards with a photograph, name and optional brand or short description. |
| Search | Find products by names, categories, brands and technical terminology; offer relevant filters where supported by the data. |
| Product detail | Show product name, optional brand, image gallery, description and technical specifications. |

Use readable, shareable product and category URLs based on their slugs. Support loading, empty, no-results, error and missing-image states.

## 4. Data model at a glance

PostgreSQL is the source of truth. Elasticsearch is planned for product discovery. The agreed catalogue model contains only three tables:

| Entity | Available fields |
|---|---|
| `categories` | `id`, `parent_id`, `name`, `slug`, `sort_order` |
| `products` | `id`, `category_id`, `name`, `slug`, `brand`, `description`, `specifications`, `source_reference`, `status`, `created_at`, `updated_at` |
| `product_images` | `id`, `product_id`, `image_url`, `image_role`, `alt_text`, `sort_order` |

Categories can be nested. Each product belongs to one primary category and can have multiple images. Only published products should be publicly visible. Source references and internal timestamps do not need to appear on public pages.

### Technical specifications

`specifications` is a flexible JSON object rather than a fixed set of database columns. The UI must render applicable properties dynamically, using readable labels and units instead of raw keys.

| Example product | Example display |
|---|---|
| Bracket | Slot sizes: 0.018″, 0.022″; Hooks: No Hook, 3 WH, 345 WH |
| Molar band | M size range: #28–#44+; G size range: #1–#32 |
| Archwire | Round: 0.014″; Rectangular: 0.016 × 0.022″ |
| Attachment | Shapes: Round, Rectangular |

These are illustrative examples, not approved product records. Render lists, grouped values and reference tables as appropriate. Preserve related dimensions and size systems together; never generate combinations from independent option lists. Hide missing fields instead of displaying misleading defaults. Specifications describe available family-level options, not selectable purchasing variants. Packaging may be shown as descriptive information when verified.

### Product imagery

Images have four roles: `product`, `packaging`, `application` and `diagram`. Use the first product-role image by sort order (ID as tiebreaker) as the cover; provide a placeholder if unavailable. Display the remaining images in an ordered gallery with their supplied alternative text. Clinical photographs require permission to publish.

## 5. UI principles

- Prioritize technical clarity, high-quality product imagery, readable typography and straightforward navigation over promotional clutter.
- Build reusable category cards, product cards, galleries and dynamic specification components; avoid separate layouts hardcoded for every product family.
- Keep product summaries derived from the description, and technical facts sourced from specifications. Do not require duplicate content fields for presentation.
- Make the catalogue accessible, mobile-friendly and fast; use responsive images and keyboard-accessible controls.

## 6. Boundaries and open decisions

Start with mock data shaped around the entities above if the API is not ready. API response contracts, search facets, brand identity, visual design and the final category tree remain to be agreed. The supplied catalogue photos contain cropped or ambiguous details; verify product names, measurements and package meanings before publication. Do not invent clinical claims or unsupported specifications.

Backend implementation, administration, inventory, sales, tracking and marketing integrations are outside this frontend brief.
