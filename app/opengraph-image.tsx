import { ImageResponse } from "next/og"

export const alt = "Vega Morada, CRM specialist and automation consultant. HubSpot, Zoho, and GoHighLevel."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", padding: 60, background: "#0b1525", color: "#f1f8fc", fontFamily: "sans-serif", alignItems: "stretch" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "32px 35px", border: "1px solid #385268", borderRadius: 24, background: "#101f32" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 54, height: 54, borderRadius: 14, background: "#163e4a", color: "#a0eced", fontSize: 23, fontWeight: 700 }}>VM</div>
            <div style={{ display: "flex", fontSize: 25, fontWeight: 700 }}>Vega Morada</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", color: "#a0eced", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>CRM SPECIALIST &amp; AUTOMATION CONSULTANT</div>
            <div style={{ display: "flex", marginTop: 15, fontSize: 66, fontWeight: 700, letterSpacing: -2 }}>Less CRM cleanup.</div>
            <div style={{ display: "flex", color: "#d0e6f4", fontSize: 66, fontWeight: 700, letterSpacing: -2 }}>Better handoffs.</div>
          </div>
          <div style={{ display: "flex", color: "#bcd4e5", fontSize: 25 }}>HubSpot · Zoho · GoHighLevel</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", marginLeft: 24, width: 282, gap: 14 }}>
          {["Clean up CRM data", "Automate follow-ups", "Connect your tools"].map((label, index) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 11, padding: "18px 15px", border: "1px solid #385268", borderRadius: 14, background: "#13283b", fontSize: 21 }}>
              <span style={{ color: "#a0eced", fontSize: 17, fontWeight: 700 }}>0{index + 1}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
