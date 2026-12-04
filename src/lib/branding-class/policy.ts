// EAZY SETUP uses this product ID for every cohort and checkout variant.
export const SETUP_BRANDING_PRODUCT_IDS = ["silhang-making"] as const;
export function isSetupBrandingOrder(order: { product_id: string; status: string }) {
  return order.status === "paid" && SETUP_BRANDING_PRODUCT_IDS.some(id => id === order.product_id);
}
