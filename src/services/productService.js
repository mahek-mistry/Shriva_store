import { supabaseRequest } from './api';
import { resolveImageUrl } from '../utils/imageUrl';

/**
 * Map raw Supabase categories and products rows using the same rules as the website.
 */
export function mapCatalogData(rawCategories = [], rawProducts = []) {
  const categories = rawCategories.map(cat => ({
    id: cat.id,
    slug: cat.slug,
    name: cat.name,
    description: cat.description || '',
    rawImage: cat.image_url || '',
    image: resolveImageUrl(cat.image_url || '', 800),
    thumbnail: resolveImageUrl(cat.image_url || '', 400),
    sort_order: cat.sort_order ?? 0,
  }));

  const categoriesById = Object.fromEntries(categories.map(c => [c.id, c]));

  const products = rawProducts.map(item => {
    const category = categoriesById[item.category_id];
    const basePrice = Number(item.price) || 0;
    const salePrice =
      item.sale_price !== null && item.sale_price !== undefined
        ? Number(item.sale_price)
        : null;
    const effectivePrice = salePrice ?? basePrice;
    const key = item.slug || item.id;

    return {
      id: key,
      _uuid: item.id,
      slug: item.slug || key,
      name: item.name,
      code: item.sku || '',
      sku: item.sku || '',
      description: item.description || '',
      price: effectivePrice,
      originalPrice:
        salePrice !== null && salePrice < basePrice ? basePrice : null,
      category: category?.slug || 'jewellery',
      categoryName: category?.name || 'Jewellery',
      category_id: item.category_id,
      rawImage: item.image_url || '',
      image: resolveImageUrl(item.image_url || '', 800),
      thumbnail: resolveImageUrl(item.image_url || '', 400),
      isFeatured: Boolean(item.is_featured),
      units: item.units ?? 0,
      inStock: (item.units ?? 0) > 0,
      created_at: item.created_at,
    };
  });

  return { categories, products };
}

export async function fetchCategories() {
  const query =
    'categories?select=id,name,slug,description,image_url,is_active,sort_order&is_active=eq.true&order=sort_order.asc';
  return supabaseRequest(query);
}

export async function fetchProducts() {
  const query =
    'products?select=id,category_id,name,slug,description,sku,price,sale_price,status,is_featured,units,image_url,created_at&status=eq.active&order=created_at.desc';
  return supabaseRequest(query);
}

export async function fetchLiveCatalog() {
  const [rawCategories, rawProducts] = await Promise.all([
    fetchCategories(),
    fetchProducts(),
  ]);
  return mapCatalogData(rawCategories || [], rawProducts || []);
}
