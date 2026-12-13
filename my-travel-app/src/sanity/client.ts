import { createClient } from "next-sanity";

const projectId = "nwg23tw6";
const dataset = "production";
const apiVersion = "2026-05-15";

const apiHost = process.env.SANITY_API_HOST;

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Default to the live API (not the CDN) so edits made in the local Studio show
  // up within the revalidate window. Set SANITY_USE_CDN=true to re-enable the CDN.
  useCdn: process.env.SANITY_USE_CDN === "true",
  ...(apiHost ? { apiHost, useProjectHostname: false } : {}),
});
