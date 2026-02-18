/**
 * Environment Configuration
 *
 * Central place for all environment variables.
 * Add new env vars here for easy access across the app.
 */

const ENV = {
  // Supabase
  SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  SUPABASE_KEY: process.env.EXPO_PUBLIC_SUPABASE_KEY,

  // App Config
  APP_ENV: process.env.EXPO_PUBLIC_APP_ENV || "development",
  API_URL: process.env.EXPO_PUBLIC_API_URL,

  // Features (optional)
  ENABLE_ANALYTICS: process.env.EXPO_PUBLIC_ENABLE_ANALYTICS === "true",
  ENABLE_DEBUG: process.env.EXPO_PUBLIC_ENABLE_DEBUG === "true",
};

// Validation
const requiredEnvVars = ["SUPABASE_URL", "SUPABASE_KEY"];

const missingEnvVars = requiredEnvVars.filter((key) => !ENV[key]);

if (missingEnvVars.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingEnvVars.join(", ")}\n` +
      `Please check your .env file.`,
  );
}

// Helper to check if we're in development
export const isDevelopment = ENV.APP_ENV === "development";
export const isProduction = ENV.APP_ENV === "production";

export default ENV;
