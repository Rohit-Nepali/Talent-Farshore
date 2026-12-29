/** Where the API in ../server runs. Production builds default to Render, so a deploy needs no env var; set API_ORIGIN to override. */
export const API_ORIGIN =
  process.env.API_ORIGIN ?? (process.env.NODE_ENV === "production" ? "https://farshore-api.onrender.com" : "http://localhost:8000");
