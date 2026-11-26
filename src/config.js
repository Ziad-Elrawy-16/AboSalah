// Runtime switches (see frontend/README.md). Set them in .env.development / .env.production.
export const CONFIG = {
  useMock: import.meta.env.VITE_USE_MOCK === 'true',     // run the storefront without a backend (sample data)
  ordersApi: import.meta.env.VITE_ORDERS_API === 'true', // enable the "contact form" order channel (POST /api/orders)
};
