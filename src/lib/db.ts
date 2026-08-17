import { createClient } from "@/lib/supabase/server";
import type {
  Product,
  Category,
  Order,
  OrderWithItems,
  OrderItem,
} from "@/types";

// Helper to get a configured client or throw a clear error
async function getClient() {
  const supabase = await createClient();
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file."
    );
  }
  return supabase;
}

// ─── Products ───────────────────────────────────────────────

export async function getProducts(options?: {
  category?: string;
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}): Promise<{ products: Product[]; total: number }> {
  const supabase = await getClient();
  const {
    category,
    search,
    sort = "name-asc",
    page = 1,
    limit = 12,
  } = options || {};

  let query = supabase
    .from("products")
    .select("*, images:product_images(*), categories!inner(name, slug)", {
      count: "exact",
    })
    .eq("is_active", true);

  if (category) {
    query = query.eq("categories.slug", category);
  }

  if (search) {
    query = query.or(
      `name.ilike.%${search}%,description.ilike.%${search}%,sku.ilike.%${search}%`
    );
  }

  switch (sort) {
    case "name-asc":
      query = query.order("name", { ascending: true });
      break;
    case "name-desc":
      query = query.order("name", { ascending: false });
      break;
    case "price-asc":
      query = query.order("unit_price", { ascending: true });
      break;
    case "price-desc":
      query = query.order("unit_price", { ascending: false });
      break;
    case "newest":
      query = query.order("created_at", { ascending: false });
      break;
    default:
      query = query.order("name", { ascending: true });
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;
  query = query.range(from, to);

  const { data, error, count } = await query;

  if (error) throw error;
  return { products: (data as unknown as Product[]) || [], total: count || 0 };
}

export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  const supabase = await getClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, images:product_images(*), categories(name, slug)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null;
    throw error;
  }
  return data as unknown as Product;
}

export async function getRelatedProducts(
  productId: string,
  categoryId: string,
  limit = 4
): Promise<Product[]> {
  const supabase = await getClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, images:product_images(*)")
    .eq("category_id", categoryId)
    .eq("is_active", true)
    .neq("id", productId)
    .limit(limit);

  if (error) throw error;
  return (data as unknown as Product[]) || [];
}

export async function getFeaturedProducts(
  limit = 8
): Promise<Product[]> {
  const supabase = await getClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, images:product_images(*)")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data as unknown as Product[]) || [];
}

// ─── Categories ─────────────────────────────────────────────

export async function getCategories(): Promise<Category[]> {
  const supabase = await getClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });

  if (error) throw error;
  return (data as Category[]) || [];
}

export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  const supabase = await getClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null;
    throw error;
  }
  return data as Category;
}

// ─── Orders ─────────────────────────────────────────────────

export async function getOrders(userId: string): Promise<Order[]> {
  const supabase = await getClient();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data as Order[]) || [];
}

export async function getOrderById(
  orderId: string,
  userId: string
): Promise<OrderWithItems | null> {
  const supabase = await getClient();
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select("*")
    .eq("id", orderId)
    .eq("user_id", userId)
    .single();

  if (orderError) {
    if (orderError.code === "PGRST116") return null;
    throw orderError;
  }

  const { data: items, error: itemsError } = await supabase
    .from("order_items")
    .select("*")
    .eq("order_id", orderId);

  if (itemsError) throw itemsError;

  return {
    ...(order as Order),
    items: (items as OrderItem[]) || [],
  };
}
