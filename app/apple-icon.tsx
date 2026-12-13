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
          borderRadius: "44px",
          background: "linear-gradient(145deg, #0b3b2e 0%, #06281f 55%, #031510 100%)",
          border: "4px solid rgba(16, 185, 129, 0.35)",
          position: "relative",
        }}
      >
        <svg viewBox="0 0 64 64" width="128" height="128" fill="none">
          <path
            d="M16 21C16 17.686 18.686 15 22 15H42C45.314 15 48 17.686 48 21V25.5C48 27.6 46.7 29.4 44.7 30.1L27.5 36.2C24.4 37.3 21.1 35 21.1 31.7V25.5L16 21Z"
            fill="#34D399"
          />
          <path
            d="M48 33.5V39C48 42.314 45.314 45 42 45H27.2L17.8 51.4C16.7 52.15 15.2 51.36 15.2 50.03V39.2C15.2 36.9 16.7 34.8 18.9 34.1L37.4 28.1C41.8 26.7 48 29.2 48 33.5Z"
            fill="#10B981"
          />
          <circle cx="47.5" cy="16.5" r="4.5" fill="#FBBF24" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
