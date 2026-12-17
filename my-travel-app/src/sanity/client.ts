import { createClient } from "@sanity/client";

const projectId = "nwg23tw6";
const dataset = "production";
const apiVersion = "2026-05-15";

const apiHost = process.env.SANITY_API_HOST;

// In production the Sanity CDN serves cached documents from the edge (much
// faster, especially for visitors far from the API origin). Development keeps
// the live API so edits made in the local Studio show up immediately.
// SANITY_USE_CDN=true|false overrides the default either way.
const useCdn =
  process.env.SANITY_USE_CDN === "true" ||
  (process.env.SANITY_USE_CDN !== "false" &&
    process.env.NODE_ENV === "production");

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn,
  ...(apiHost ? { apiHost, useProjectHostname: false } : {}),
});
