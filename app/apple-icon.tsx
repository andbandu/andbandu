import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          borderRadius: 36,
          border: "4px solid #F04E4E",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 82,
            fontWeight: 700,
          }}
        >
          <span>&amp;</span>
          <span style={{ color: "#F04E4E" }}>.</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
