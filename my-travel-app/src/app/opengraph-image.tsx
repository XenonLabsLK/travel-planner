import { ImageResponse } from "next/og";

export const alt = "Travel with Praneeth — private Sri Lanka tours with a local driver";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0E3B2E",
          color: "#FFF8ED",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 999,
              background: "#F2B84B",
              color: "#0E3B2E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            P
          </div>
          <div style={{ fontSize: 28, letterSpacing: 1 }}>TRAVEL WITH PRANEETH</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700 }}>
            Private Sri Lanka,
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700 }}>
            driven by a local.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#F2B84B" }}>
            Sigiriya · Kandy · Ella · Yala · Galle
          </div>
        </div>

        <div style={{ fontSize: 24, color: "#D9E7DF" }}>
          travelwithpraneeth.com · WhatsApp +94 76 312 4796
        </div>
      </div>
    ),
    { ...size },
  );
}
