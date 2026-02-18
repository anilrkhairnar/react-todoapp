import * as SecureStore from "expo-secure-store";

const STORAGE_KEYS = {
  SESSION: "auth_session",
  USER: "auth_user",
  REFRESH_TOKEN: "auth_refresh_token",
};

const setSecureItem = async (key, value) => {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch (error) {
    console.error(`Error storing ${key}:`, error);
    throw error;
  }
};

const getSecureItem = async (key) => {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (error) {
    console.error(`Error retrieving ${key}:`, error);
    return null;
  }
};

const removeSecureItem = async (key) => {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.error(`Error removing ${key}:`, error);
  }
};

const clearSecureItems = async () => {
  try {
    await Promise.all([
      removeSecureItem(STORAGE_KEYS.SESSION),
      removeSecureItem(STORAGE_KEYS.USER),
      removeSecureItem(STORAGE_KEYS.REFRESH_TOKEN),
    ]);
  } catch (error) {
    console.error("Error clearing storage:", error);
  }
};

export {
  clearSecureItems,
  getSecureItem,
  removeSecureItem,
  setSecureItem,
  STORAGE_KEYS,
};
