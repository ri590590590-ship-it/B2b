/**
 * Format a number as Pakistani Rupees
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Format a date string to a readable format
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Format a date string to a short format
 */
export function formatDateShort(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Generate a slug from a string
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Truncate text to a specified length
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length).trim() + "...";
}

/**
 * Merge class names (simple utility - use cn() from a library for complex cases)
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Generate a random order number
 */
export function generateOrderNumber(): string {
  const date = new Date();
  const datePart = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
  const randomPart = String(Math.floor(Math.random() * 99999)).padStart(5, "0");
  return `NE-${datePart}-${randomPart}`;
}

/**
 * Get WhatsApp link with pre-filled message
 */
export function getWhatsAppLink(phone: string, message?: string): string {
  const encodedMessage = message
    ? encodeURIComponent(message)
    : encodeURIComponent(
        "Hello! I am interested in your industrial products. Can you provide more information?"
      );
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number format (Pakistan)
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^(\+92|0|92)?[0-9]{10,12}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ""));
}
