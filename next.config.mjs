/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/case-studies/crm-customer-operations", destination: "/case-studies/bluecloudusa" },
      { source: "/case-studies/ecommerce-inventory-integration", destination: "/case-studies/the-lucky-harvest" },
      { source: "/case-studies/crm-business-reporting", destination: "/case-studies/we-clear-junk" },
    ]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
