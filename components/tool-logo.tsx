import Image from "next/image"
import { Bot, Boxes, ClipboardList, Code2, ContactRound, Plug, Sheet, Webhook, Workflow } from "lucide-react"

const toolLogos = [
  ["hubspot", "HubSpot"],
  ["zoho-desk", "Zoho Desk"],
  ["zoho", "Zoho"],
  ["pipedrive", "Pipedrive"],
  ["gohighlevel", "GoHighLevel"],
  ["freshdesk", "Freshdesk"],
  ["microsoft-365", "Microsoft 365"],
  ["linkedin", "LinkedIn"],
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

const workflowIcons = {
  "Hermes": Bot,
  "Zoho CRM": ContactRound,
  "Zoho Inventory": Boxes,
  "Zoho Projects": ClipboardList,
  "Zoho Flow": Workflow,
  "Zoho Sheet": Sheet,
  "Deluge (Zoho Scripting)": Code2,
  "Simpro": ClipboardList,
  "APIs": Plug,
  "Webhooks": Webhook,
} as const

export function ToolLogo({ tool, size = 16 }: { tool: string; size?: number }) {
  const WorkflowIcon = workflowIcons[tool as keyof typeof workflowIcons]
  if (WorkflowIcon) {
    return <WorkflowIcon className="tool-logo workflow-tool-icon" size={size} aria-hidden="true" />
  }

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
