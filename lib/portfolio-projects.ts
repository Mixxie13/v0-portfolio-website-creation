export type Project = {
  title: string
  description: string
  details: string
  tags: string[]
  image: string | null
  imageAlt?: string
  companionImage?: { src: string; alt: string }
  fullImage?: string
  diagram?: readonly [string, string, string]
}

type Category = {
  label: string
  blurb: string
  caseStudyHref?: string
  projects: Project[]
}

export const categories: Category[] = [
  {
    "label": "GoHighLevel",
    "blurb": "A fictional skincare studio demo covering CRM setup, consultation intake, service routing, and a branded email.",
    "caseStudyHref": "/case-studies/lumiere-gohighlevel",
    "projects": [
      {
        "title": "Lumière CRM & Sales Pipeline",
        "description": "A GoHighLevel CRM and eight-stage sales pipeline for a fictional skincare studio.",
        "details": "I organized contact and opportunity fields, tags, and saved views for day-to-day follow-up. The demo was populated with 20 example contacts and 20 opportunities, with 10 contact Smart Lists and seven opportunity Smart Lists to demonstrate segmentation and pipeline review. All records and opportunity values were simulated.",
        "tags": [
          "GoHighLevel",
          "CRM Configuration",
          "Sales Pipeline",
          "Smart Lists"
        ],
        "image": "/projects/lumiere-pipeline.png",
        "fullImage": "/projects/lumiere-pipeline.png",
        "imageAlt": "Lumière demo sales pipeline with example opportunities in GoHighLevel"
      },
      {
        "title": "Lumière Consultation Form & Thank-You Page",
        "description": "A branded lead form and confirmation screen built on native GoHighLevel fields.",
        "details": "I styled the native form with custom CSS while keeping contact details, interested service, lead source, and communication preferences connected to the CRM. A controlled submission appeared in the form’s submission history and displayed the matching thank-you screen. The confirmation acknowledges an inquiry, not a booked appointment.",
        "tags": [
          "GoHighLevel",
          "Forms",
          "Custom CSS",
          "Lead Capture"
        ],
        "image": "/projects/lumiere-form.png",
        "fullImage": "/projects/lumiere-form.png",
        "imageAlt": "Lumière consultation form with branded header and native HighLevel fields",
        "companionImage": {
          "src": "/projects/lumiere-thank-you.png",
          "alt": "Lumière thank-you page confirming receipt of a consultation request"
        }
      },
      {
        "title": "Lumière Lead Capture Automation",
        "description": "Route new and repeat consultation inquiries without creating a second open opportunity.",
        "details": "The draft checks the contact for an open opportunity in the client acquisition pipeline. Repeat inquiries take a separate notification path. New opportunities route by service, using $120 for Hydrating Facial, $150 for Signature Facial, $180 for Anti-Aging Facial, and $0 for other or unspecified services. Both routes lead to a follow-up task and the confirmation email. I verified the saved configuration; the workflow was not published or run end to end.",
        "tags": [
          "GoHighLevel",
          "Workflow Automation",
          "Duplicate Prevention",
          "Lead Routing"
        ],
        "image": "/projects/lumiere-workflow.png",
        "fullImage": "/projects/lumiere-workflow.png",
        "imageAlt": "Lumière lead capture workflow in the GoHighLevel builder"
      },
      {
        "title": "Lumière Consultation Confirmation Email",
        "description": "A branded HTML acknowledgment with a personalized first-name greeting.",
        "details": "I saved the email in the draft workflow and checked the desktop and mobile previews in HighLevel. One controlled Gmail test showed the branding and first-name personalization working. It landed in Spam, so inbox placement remained unresolved. No customer emails were sent.",
        "tags": [
          "GoHighLevel",
          "HTML Email",
          "Personalization",
          "Email Testing"
        ],
        "image": "/projects/lumiere-email.png",
        "fullImage": "/projects/lumiere-email.png",
        "imageAlt": "The branded Lumière confirmation email as rendered in Gmail"
      }
    ]
  },
  {
    label: "HubSpot",
    blurb: "Workflows for sales outreach, customer onboarding, and monthly campaign responses.",
    projects: [
      {
        title: "HubSpot Sequence Exit Routing",
        description:
          "Route replies, booked meetings, and errors when a contact leaves a sales sequence.",
        details:
          "The workflow branches when a contact is unenrolled. Replies are routed for manual classification, and both replies and sequence errors generate an internal notification, a task, and record associations. A booked meeting triggers an internal notification. A fallback path handles unmatched outcomes.",
        tags: ["HubSpot Sales Hub", "Sales Sequences", "Task Automation"],
        image: "/projects/hubspot-outreach-editor.png",
        fullImage: "/projects/hubspot-outreach-editor-full.png",
      },
      {
        title: "HubSpot Payment and Onboarding",
        description:
          "Send the welcome email and follow up when the onboarding form is still missing after two days.",
        details:
          "The post-payment workflow sends a welcome email with Form A and waits two days. It then checks whether Form A was submitted. Completed submissions exit the workflow, while incomplete submissions receive an onboarding reminder.",
        tags: ["HubSpot Marketing Hub", "Customer Onboarding", "Email Automation"],
        image: "/projects/hubspot-onboarding-editor.png",
        fullImage: "/projects/hubspot-onboarding-editor-full.png",
      },
      {
        title: "HubSpot Monthly Campaign Responses",
        description:
          "Check that each monthly response includes a campaign ID and route it for internal review.",
        details:
          "A Form B submission enrolls the contact. The workflow checks whether a campaign ID is present. The team receives one notification to verify a linked response and a different notification to review a response with a missing ID.",
        tags: ["HubSpot Marketing Hub", "HubSpot Forms", "Campaign Tracking"],
        image: "/projects/hubspot-response-crop.png",
      },
    ],
  },
  {
    label: "Zoho",
    blurb:
      "All Zoho CRM, Desk, Flow, and Sheet implementations in one place, from lead intake to customer resolution",
    projects: [
      {
        title: "Zoho Flow Website Forms",
        description:
          "Connected website forms to Zoho CRM, Zoho Desk, and Zoho Sheet for a coordinated intake process.",
        details:
          "Designed Zoho Flow automations for contact, quote, moving, and quick-booking forms. The flows route submissions into the right CRM and Desk records, create supporting sheet entries, and keep the customer journey moving without manual re-entry.",
        tags: ["Zoho Flow", "Zoho CRM", "Zoho Desk", "Zoho Sheet"],
        image: "/projects/zoho-flow-website-forms.png",
      },
      {
        title: "Zoho CRM Leads Workspace",
        description:
          "Configured a structured lead workspace for managing booking enquiries, owners, services, urgency, and contact details.",
        details:
          "Organized Zoho CRM lead records with custom views, booking fields, contact information, service details, tags, and ownership data so teams can qualify and act on enquiries consistently.",
        tags: ["Zoho CRM", "Leads", "CRM Operations", "Data Management"],
        image: "/projects/zoho-crm-leads-workspace-public.png",
      },
      {
        title: "Zoho CRM Analytics Dashboard",
        description:
          "Built an analytics dashboard tracking enquiries, bookings, revenue, sources, team performance, and conversion outcomes.",
        details:
          "Created a management dashboard with KPI cards and visual reports for monthly enquiry trends, source performance, team performance, booking outcomes, pipeline, and booking value.",
        tags: ["Zoho CRM", "Analytics", "Dashboards", "Reporting"],
        image: "/projects/zoho-crm-analytics-dashboard-public.png",
      },
      {
        title: "Zoho CRM Reports Library",
        description:
          "Created a reusable reporting library for revenue, lead volume, enquiry channels, pipeline, and booking performance.",
        details:
          "Structured CRM reports that turn operational records into clear performance views, including revenue by sector, monthly booking value, lead volume, source performance, and booking conversion.",
        tags: ["Zoho CRM", "Reports", "Business Intelligence", "Performance"],
        image: "/projects/zoho-crm-reports-library-public.png",
      },
      {
        title: "Webform Initial Desk Acknowledgement",
        description:
          "Automatically acknowledged new enquiries after they were created as Zoho Desk tickets and linked to CRM.",
        details:
          "Built a live Zoho Flow with CRM triggers, decision logic, delays, lead lookups, and a Desk email reply. The workflow sends an automated acknowledgement while keeping the ticket and lead context connected for the team.",
        tags: ["Zoho Flow", "Zoho Desk", "Zoho CRM", "Customer Support"],
        image: "/projects/webform-initial-desk-acknowledgement.png",
      },
      {
        title: "Inbound Bookings Ticket Workflow",
        description:
          "Structured inbound booking requests in Zoho Desk with purpose-built booking and ticket fields.",
        details:
          "Configured booking and ticket information layouts for the Inbound Bookings Team, including journey type, service type, postcode, contact details, CRM IDs, subject, and description fields.",
        tags: ["Zoho Desk", "Ticketing", "CRM Operations", "Bookings"],
        image: "/projects/inbound-bookings-ticket-workflow.png",
      },
      {
        title: "Zoho Flow Execution Monitoring",
        description:
          "Monitored automation health with execution summaries, success rates, and daily flow activity.",
        details:
          "Used Zoho Flow summary reporting to track execution volume and success across the last seven days, making it easier to identify failed executions, review automation activity, and validate workflow performance.",
        tags: ["Zoho Flow", "Reporting", "Monitoring", "Automation"],
        image: "/projects/zoho-flow-execution-monitoring.png",
      },
    ],
  },

  {
    label: "n8n",
    blurb:
      "n8n implementations in one place, from AI agents and LLM workflows to API orchestration, data processing, and content automation",
    projects: [
      {
        title: "AI-Powered Facebook Chatbot",
        description:
          "Developed an AI chatbot for handling customer enquiries and support requests.",
        details:
          "Built an AI agent integrated with Facebook Messenger using prompt engineering to qualify leads, answer common questions, and route more complex enquiries to human agents.",
        tags: ["n8n", "AI", "Facebook", "Customer Service", "Chatbot"],
        image: "/projects/workflow-06.png",
        fullImage: "/projects/workflow-06-full.png",
      },
      {
        title: "Jobs Scraper + Resume Optimizer",
        description:
          "Built a workflow that scrapes job listings and tailors resumes using AI.",
        details:
          "Created an automation that scrapes job postings, extracts relevant requirements, and uses AI to tailor resume content around the requirements identified in each job listing.",
        tags: ["n8n", "AI", "Web Scraping", "Automation"],
        image: "/projects/workflow-07.png",
      },
      {
        title: "AI Appointment Setter",
        description:
          "Built an automated workflow for lead qualification and appointment scheduling.",
        details:
          "Built an AI agent that qualifies leads through conversation, checks availability, schedules appointments in connected calendar systems, and sends confirmation emails.",
        tags: ["n8n", "AI", "Sales Automation", "Lead Management"],
        image: null,
        diagram: ["Qualify lead","Check availability","Book & confirm"],
      },
      {
        title: "RAG Knowledge Base Agents",
        description:
          "Developed AI agents that use knowledge bases to generate context-aware responses.",
        details:
          "Created AI agents using Retrieval-Augmented Generation (RAG) to retrieve relevant information from company knowledge bases and documentation when generating responses.",
        tags: ["n8n", "AI", "RAG", "Knowledge Management"],
        image: null,
        diagram: ["Receive question","Retrieve relevant docs","Draft an answer"],
      },
      {
        title: "YouTube Shorts & Reels Creator",
        description:
          "Automated generation and formatting of short-form video content for distribution.",
        details:
          "Set up an n8n workflow to convert long-form content into short-form content for YouTube Shorts and Instagram Reels with captions, transitions, and platform-specific formatting.",
        tags: ["n8n", "Video Automation", "Social Media", "Content"],
        image: null,
        diagram: ["Use long-form content","Make short clips","Format & caption"],
      },
    ],
  },

  {
    label: "Make.com",
    blurb:
      "All Make.com scenarios in one place, covering data, files, finance, notifications, and business processes",
    projects: [
      {
        title: "Gmail to Google Drive Auto-Organization",
        description:
          "Automated sorting and organization of email attachments into structured Google Drive folders.",
        details:
          "Built a Make.com scenario to categorize and organize email attachments into Google Drive folders based on file type, sender, and date.",
        tags: ["Make.com", "Gmail", "Google Drive", "Workflow Automation"],
        image: "/projects/workflow-04.png",
        fullImage: "/projects/workflow-04-full.png",
      },
      {
        title: "Xero to Asana Financial Workflow",
        description:
          "Connected financial transactions with project task creation through Make.com.",
        details:
          "Created a Make.com integration between Xero and Asana to automatically create project tasks from financial transactions, connecting financial information with project accounting and expense-tracking workflows.",
        tags: ["Make.com", "Xero", "Asana", "Finance"],
        image: "/projects/workflow-05.png",
        fullImage: "/projects/workflow-05-full.png",
      },
      {
        title: "Zoho to WooCommerce Product Creation",
        description:
          "Created WooCommerce products from Zoho Inventory records with duplicate checks and category handling.",
        details:
          "Built a Make.com scenario that watches Zoho Inventory, searches WooCommerce products, aggregates data, routes existing and new SKU paths, and creates products when needed.",
        tags: ["Make.com", "Zoho Inventory", "WooCommerce", "Product Sync"],
        image: "/projects/zoho-to-woocommerce-product-creation.png",
      },
      {
        title: "WooCommerce Product ID Backfill",
        description:
          "Backfilled WooCommerce product IDs into Zoho Inventory records while handling matched and unmatched products.",
        details:
          "Created a scheduled Make.com workflow using iterators, routers, filters, WooCommerce searches, and Zoho Inventory API calls to reconcile existing product identifiers.",
        tags: [
          "Make.com",
          "WooCommerce",
          "Zoho Inventory",
          "Data Reconciliation",
        ],
        image: "/projects/woocommerce-product-id-backfill.png",
      },
      {
        title: "Product Reconciliation and Variant Sync",
        description:
          "Reconciled products and variants across Zoho Inventory and WooCommerce with branching logic.",
        details:
          "Designed a Make.com scenario with routers, iterators, JSON parsing, aggregation, and conditional paths to synchronize product records and variants between systems.",
        tags: ["Make.com", "Zoho Inventory", "WooCommerce", "Variants"],
        image: "/projects/product-reconciliation-and-variant-sync.png",
      },
      {
        title: "WooCommerce Orders to Zoho Sales Orders",
        description:
          "Converted WooCommerce orders into Zoho Inventory sales orders with customer and product routing.",
        details:
          "Built an on-demand Make.com workflow that searches for existing customers, creates or updates records, parses order data, iterates through line items, and generates Zoho sales orders.",
        tags: [
          "Make.com",
          "WooCommerce",
          "Zoho Inventory",
          "Order Automation",
        ],
        image: "/projects/woocommerce-orders-to-zoho-sales-orders.png",
      },
      {
        title: "WooCommerce Product Variant Updates",
        description:
          "Updated WooCommerce products and variations from Zoho Inventory data with fallback paths.",
        details:
          "Implemented a Make.com scenario that checks product existence, branches between simple products and variants, and updates the matching WooCommerce records.",
        tags: [
          "Make.com",
          "WooCommerce",
          "Zoho Inventory",
          "Product Variants",
        ],
        image: null,
        diagram: ["Read Zoho update","Match the product","Update the variation"],
      },
      {
        title: "Product Creation with Variant Support",
        description:
          "Created WooCommerce products and variants from Zoho Inventory with structured branching and parsing.",
        details:
          "Built a Make.com product sync using routers, iterators, JSON parsing, WooCommerce actions, and Zoho Inventory API calls for simple and variable products.",
        tags: [
          "Make.com",
          "WooCommerce",
          "Zoho Inventory",
          "Variant Automation",
        ],
        image: "/projects/product-creation-with-variant-support.png",
      },
    ],
  },

  {
    label: "Zapier",
    blurb:
      "All Zapier implementations in one place, covering lead management, task creation, follow-up, and AI content repurposing",
    projects: [
      {
        title: "AI Content Repurposing Engine",
        description:
          "Created an AI workflow that transforms long-form content into social media formats.",
        details:
          "Developed a Zapier-based AI automation that takes blog posts and other long-form content and generates adapted versions for LinkedIn, Instagram, Twitter, and Facebook.",
        tags: ["Zapier", "AI", "Content Creation", "Automation"],
        image: "/projects/workflow-03.png",
      },
      {
        title: "Asana CRM Lead Engagement Workflow",
        description:
          "Automated lead tracking and follow-up workflows to support more consistent engagement.",
        details:
          "Implemented a Zapier integration connecting CRM data with Asana, automating task creation, notifications, and follow-up reminders to support consistent lead follow-up.",
        tags: ["Zapier", "Asana", "CRM", "Lead Management"],
        image: "/projects/workflow-01.png",
      },
      {
        title: "Automated Lead Enrichment System",
        description:
          "Enriched lead records with company data, engagement scores, and firmographic information to support targeting.",
        details:
          "Created a Zapier API workflow that automatically enriches lead profiles with additional data, supporting more complete lead records and more informed outreach.",
        tags: ["Zapier", "API", "Lead Gen", "Data Processing"],
        image: "/projects/workflow-02.png",
      },
    ],
  },
  {
    label: "Hermes",
    blurb: "Hands-on setup and configuration of a Hermes-based AI agent.",
    projects: [
      {
        title: "Hermes AI Agent Setup",
        description: "Set up and configured an AI agent using Hermes.",
        details:
          "My contribution focused on the hands-on setup of the agent in Hermes. This project showcases AI agent configuration.",
        tags: ["Hermes", "AI Agents", "Agent Configuration"],
        image: "/projects/hermes-audit-blurred.png",
      },
    ],
  },
]
