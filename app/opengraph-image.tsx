import { ImageResponse } from "next/og";

export const alt = "Vedant Multispeciality Clinic and Medicine Store";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", background: "#23379b", color: "#fff", padding: 80 }}>
        <div style={{ fontSize: 84, fontWeight: 800 }}>Vedant Multispeciality Clinic</div>
        <div style={{ fontSize: 40, color: "#f1c940", marginTop: 24 }}>Dental · X-ray · ECG · Pathology</div>
        <div style={{ fontSize: 32, marginTop: 40 }}>With Vedant Medicine Store · Padhan Sahi, 752050</div>
      </div>
    ),
    size,
  );
}
