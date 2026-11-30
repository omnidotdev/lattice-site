/**
 * Application configuration.
 */
const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`).
  // `bun brand:sync` pulls this product's logo kit into `public/brand`
  productId: "lattice",
  name: "Lattice",
  // mirrors catalog SSOT (omni-api products.ts `icon`)
  icon: "🔲",
  tagline: "APIs unified, Omnigraph ignited",
  description:
    "A comprehensive omnigraph toolkit for managing and connecting various API services under a unified framework, addressing the challenges of API service sprawl.",
  keywords: [
    "graphql",
    "rest",
    "federation",
    "api",
    "gateway",
    "omnigraph",
    "supergraph",
    "subgraph",
    "schema",
  ],
  organization: {
    name: "Omni",
    website: "https://omni.dev",
    url: "https://omni.dev",
  },
  links: {
    docs: "https://docs.omni.dev/products/lattice",
    github: "https://github.com/omnidotdev/lattice",
    taproot: "https://taproot.omni.dev",
  },
};

export default app;
