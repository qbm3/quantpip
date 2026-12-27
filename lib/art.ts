import commodities from "@/public/images/commodities.webp";
import crypto from "@/public/images/crypto.webp";
import forex from "@/public/images/forex.webp";
import indices from "@/public/images/indices.webp";
import shares from "@/public/images/shares.webp";

/** One photo for each market, with a description for people who can't see it. */
export const marketArt = { forex, shares, indices, commodities, crypto };
export const marketAlt = {
  forex: "Euro banknotes spread out on a table",
  shares: "City towers against a deep blue sky",
  indices: "A financial district seen across the water",
  commodities: "Rows of gold bars",
  crypto: "A bitcoin resting on a laptop",
};
