export type ResolvedPlace = {
  name: string;
  lat: number;
  lng: number;
};

type Coordinate = { lat: number; lng: number };

/**
 * Coordinates for the destinations used in tour `locationLabel` values.
 * Exact pins beat geocoding place names (e.g. "Ella" can resolve abroad).
 * Extend this list as new destinations are added; long term these should live
 * on the destination documents in Sanity.
 */
const PLACE_COORDINATES: Record<string, Coordinate> = {
  sigiriya: { lat: 7.9569, lng: 80.7603 },
  pidurangala: { lat: 7.9654, lng: 80.762 },
  dambulla: { lat: 7.8562, lng: 80.649 },
  minneriya: { lat: 8.0333, lng: 80.8833 },
  katunayake: { lat: 7.1808, lng: 79.8846 },
  polonnaruwa: { lat: 7.9403, lng: 81.0188 },
  anuradhapura: { lat: 8.3114, lng: 80.4037 },
  kandy: { lat: 7.2906, lng: 80.6337 },
  ella: { lat: 6.8667, lng: 81.0466 },
  yala: { lat: 6.3728, lng: 81.5073 },
  galle: { lat: 6.0535, lng: 80.221 },
  "nuwara eliya": { lat: 6.9497, lng: 80.7891 },
  colombo: { lat: 6.9271, lng: 79.8612 },
  negombo: { lat: 7.2081, lng: 79.8358 },
  mirissa: { lat: 5.9484, lng: 80.459 },
  trincomalee: { lat: 8.5874, lng: 81.2152 },
  jaffna: { lat: 9.6615, lng: 80.0255 },
  "horton plains": { lat: 6.8094, lng: 80.8057 },
  "adams peak": { lat: 6.8096, lng: 80.4994 },
};

function normalize(value: string) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function findCoordinate(name: string): Coordinate | null {
  const key = normalize(name);
  if (PLACE_COORDINATES[key]) return PLACE_COORDINATES[key];

  const match = Object.keys(PLACE_COORDINATES).find(
    (candidate) => key.includes(candidate) || candidate.includes(key),
  );
  return match ? PLACE_COORDINATES[match] : null;
}

/** Split a `locationLabel` such as "Sigiriya · Kandy · Ella" into place names. */
export function splitLocationLabel(label: string) {
  return label
    .split(/[·,|]/)
    .map((place) => place.trim())
    .filter(Boolean);
}

/** Resolve every destination that has a known coordinate. */
export function resolvePlaceCoordinates(label: string): ResolvedPlace[] {
  return splitLocationLabel(label).flatMap((name) => {
    const coordinate = findCoordinate(name);
    return coordinate ? [{ name, ...coordinate }] : [];
  });
}

/**
 * Google Maps link for the whole label. Every place gets ", Sri Lanka" so
 * ambiguous names (e.g. "Ella") resolve inside the country.
 */
export function buildGoogleMapsHref(label: string) {
  const places = splitLocationLabel(label).map(
    (place) => `${place}, Sri Lanka`,
  );

  if (places.length === 0) return "https://www.google.com/maps";
  if (places.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(places[0])}`;
  }

  const origin = encodeURIComponent(places[0]);
  const destination = encodeURIComponent(places[places.length - 1]);
  const waypoints = places
    .slice(1, -1)
    .map((place) => encodeURIComponent(place))
    .join("|");

  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${
    waypoints ? `&waypoints=${waypoints}` : ""
  }`;
}
