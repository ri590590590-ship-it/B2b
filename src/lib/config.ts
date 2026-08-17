// Site configuration for Nasrullah Enterprises

export const siteConfig = {
  name: "Nasrullah Enterprises",
  tagline: "Your Trusted B2B Supply Partner",
  description:
    "Nasrullah Enterprises is a leading B2B supplier of industrial bearings, power transmission components, hydraulic systems, pneumatic equipment, industrial tools, and safety equipment. Serving businesses across Pakistan with quality products and reliable service.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/images/og-image.jpg",
  email: "info@nasrullahenterprises.com",
  phone: "+92 302 1433539",
  whatsapp: "923021433539",
  whatsappLink: "https://wa.me/923021433539",
  whatsappMessage: "Hello! I am interested in your industrial products. Can you provide more information?",
  address: {
    street: "Industrial Area, SITE",
    city: "Karachi",
    province: "Sindh",
    country: "Pakistan",
  },
  social: {
    facebook: "#",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
  },
  workingHours: {
    weekdays: "9:00 AM - 6:00 PM",
    saturday: "9:00 AM - 2:00 PM",
    sunday: "Closed",
  },
  features: [
    {
      title: "Wholesale Pricing",
      description: "Competitive B2B pricing with volume discounts for bulk orders",
      icon: "currency",
    },
    {
      title: "Pan-Pakistan Delivery",
      description: "Reliable delivery network covering all major cities and industrial zones",
      icon: "truck",
    },
    {
      title: "Quality Assured",
      description: "All products meet international quality standards with warranties",
      icon: "shield",
    },
    {
      title: "Expert Support",
      description: "Technical team available to help you select the right products",
      icon: "support",
    },
  ],
  stats: [
    { label: "Products", value: "500+" },
    { label: "Happy Clients", value: "1000+" },
    { label: "Cities Covered", value: "50+" },
    { label: "Years Experience", value: "15+" },
  ],
};

export const WHATSAPP_NUMBER = siteConfig.whatsapp;
export const WHATSAPP_LINK = siteConfig.whatsappLink;
export const WHATSAPP_MESSAGE = siteConfig.whatsappMessage;
