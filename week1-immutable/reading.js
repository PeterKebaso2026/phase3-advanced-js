export const getCustomerName = (order) =>
  order?.customer?.name ?? "Walk-in customer";

export const getDeliveryFee = (order) => order?.delivery?.fee ?? 0;

export const getFirstItemName = (order) =>
  order?.items?.[0]?.name ?? "No items";

export const formatProductLabel = (product) =>
  product?.format?.() ?? product?.name ?? "Unknown product";

export const applyConfigDefaults = (rawConfig) => {
  const config = { ...rawConfig };
  config.currency ??= "KSh";
  config.pageSize ??= 10;
  config.title ??= "Untitled";
  return config;
};
