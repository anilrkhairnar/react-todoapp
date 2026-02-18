import "react-native-url-polyfill/auto";

import ENV from "@/src/config/env";
import {
  getSecureItem,
  removeSecureItem,
  setSecureItem,
} from "@/src/utils/secureStorage";
import { createClient } from "@supabase/supabase-js";

// Custom storage adapter for Supabase
const supabaseStorage = {
  getItem: async (key) => {
    return await getSecureItem(key);
  },
  setItem: async (key, value) => {
    await setSecureItem(key, value);
  },
  removeItem: async (key) => {
    await removeSecureItem(key);
  },
};

export const supabase = createClient(ENV.SUPABASE_URL, ENV.SUPABASE_KEY, {
  auth: {
    storage: supabaseStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
  realtime: {
    // ✅ Disable realtime if not using it
    params: {
      eventsPerSecond: 2,
    },
  },
});
