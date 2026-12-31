// Starting prices per project type. Set a value to 0 to hide the price.
export const countries = { India: ["INR", "en-IN"], "United States": ["USD", "en-US"], Canada: ["CAD", "en-CA"], "United Kingdom": ["GBP", "en-GB"], Other: ["USD", "en-US"] } as const;
export const types = ["Business website", "E-commerce store", "Web app / SaaS", "CRM / ERP"];
export const sizes = ["Small", "Medium", "Large"];
export const sizeFactor = [1, 1.7, 3];
export const base: Record<string, number[]> = { // same order as types
  INR: [14999, 29999, 124999, 89999],
  USD: [699, 1299, 4499, 3499],
  CAD: [949, 1749, 5999, 4699],
  GBP: [549, 999, 3499, 2699],
};
