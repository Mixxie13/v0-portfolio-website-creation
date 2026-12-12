import Image from "next/image"

const toolLogos = [
  ["hubspot", "HubSpot"],
  ["zoho", "Zoho"],
  ["zapier", "Zapier"],
  ["make", "Make.com"],
  ["n8n", "n8n"],
  ["wordpress", "WordPress"],
  ["woocommerce", "WooCommerce"],
  ["stripe", "Stripe"],
  ["google", "Google"],
  ["whatsapp", "WhatsApp"],
  ["netlify", "Netlify"],
  ["github", "GitHub"],
] as const

export function ToolLogo({ tool, size = 16 }: { tool: string; size?: number }) {
  const logo = toolLogos.find(([, name]) => tool === name || tool.startsWith(`${name} `))

  if (!logo) return null

  return (
    <Image
      src={`/tool-logos/${logo[0]}.svg`}
      alt=""
      width={size}
      height={size}
      className="tool-logo"
      unoptimized
    />
  )
}
