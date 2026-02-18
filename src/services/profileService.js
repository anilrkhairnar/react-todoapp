import database, { profilesCollection } from "@/src/database";
import { Q } from "@nozbe/watermelondb";
import { supabase } from "./supabase";

// ✅ Get profile from WatermelonDB (offline-first)
const getLocalProfile = async (userId) => {
  try {
    const profiles = await profilesCollection
      .query(Q.where("user_id", userId))
      .fetch();

    return profiles.length > 0 ? profiles[0] : null;
  } catch (error) {
    console.error("Get local profile error:", error);
    return null;
  }
};

// ✅ Get profile from Supabase and sync to local
const getProfile = async (userId) => {
  try {
    // First, try local
    const localProfile = await getLocalProfile(userId);

    // Then fetch from Supabase
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error && error.code !== "PGRST116") {
      // If not "not found" error, throw it
      throw error;
    }

    // ✅ Sync to local database
    if (data) {
      await saveProfileLocally(userId, data);
    }

    return { data: data || localProfile, error: null };
  } catch (error) {
    console.error("Get profile error:", error);

    // ✅ Return local profile as fallback
    const localProfile = await getLocalProfile(userId);
    return { data: localProfile, error };
  }
};

// ✅ Save profile to WatermelonDB
const saveProfileLocally = async (userId, profileData) => {
  try {
    await database.write(async () => {
      const existingProfiles = await profilesCollection
        .query(Q.where("user_id", userId))
        .fetch();

      if (existingProfiles.length > 0) {
        // Update existing
        await existingProfiles[0].update((profile) => {
          profile.email = profileData.email || "";
          profile.fullName = profileData.full_name || "";
          profile.avatarUrl = profileData.avatar_url || "";
        });
      } else {
        // Create new
        await profilesCollection.create((profile) => {
          profile.userId = userId;
          profile.email = profileData.email || "";
          profile.fullName = profileData.full_name || "";
          profile.avatarUrl = profileData.avatar_url || "";
        });
      }
    });

    console.log("✅ Profile saved locally");
  } catch (error) {
    console.error("Save profile locally error:", error);
  }
};

// ✅ Update profile (both Supabase and local)
const updateProfile = async (userId, updates) => {
  try {
    // Update Supabase
    const { data, error } = await supabase
      .from("profiles")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId)
      .select()
      .single();

    if (error) throw error;

    // ✅ Update local
    await saveProfileLocally(userId, data);

    return { data, error: null };
  } catch (error) {
    console.error("Update profile error:", error);

    // ✅ Update local even if Supabase fails (offline support)
    await saveProfileLocally(userId, updates);

    return { data: null, error };
  }
};

// Upload avatar (same as before)
const uploadAvatar = async (userId, imageUri) => {
  try {
    const ext = imageUri.split(".").pop();
    const fileName = `${userId}.${ext}`;
    const filePath = `avatars/${fileName}`;

    const response = await fetch(imageUri);

    // const blob = await response.blob();

    // 1. Create FormData instead of a Blob
    const formData = new FormData();
    formData.append("file", {
      uri: imageUri,
      name: fileName,
      type: `image/${ext === "jpg" ? "jpeg" : ext}`, // Ensure correct mime-type
    });

    const { data, error } = await supabase.storage
      .from("avatars")
      .upload(filePath, formData, {
        cacheControl: "3600",
        upsert: true,
      });

    if (error) throw error;

    const { data: urlData } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    return { data: urlData.publicUrl, error: null };
  } catch (error) {
    console.error("Upload avatar error:", error);
    return { data: null, error };
  }
};

// ✅ Check if profile is complete (instant from local DB)
const isProfileComplete = async (userId) => {
  try {
    const profile = await getLocalProfile(userId);
    const complete = !!profile?.fullName;

    // console.log("📋 Profile complete check:", {
    //   userId,
    //   hasProfile: !!profile,
    //   hasName: !!profile?.fullName,
    //   complete,
    // });

    return complete;
  } catch (error) {
    console.error("Profile complete check error:", error);
    return null;
  }
};

// ✅ Clear local profile (on logout)
const clearLocalProfile = async (userId) => {
  try {
    await database.write(async () => {
      const profiles = await profilesCollection
        .query(Q.where("user_id", userId))
        .fetch();

      for (const profile of profiles) {
        await profile.markAsDeleted();
      }
    });

    console.log("✅ Local profile cleared");
  } catch (error) {
    console.error("Clear local profile error:", error);
  }
};

export {
  clearLocalProfile,
  getLocalProfile,
  getProfile,
  isProfileComplete,
  saveProfileLocally,
  updateProfile,
  uploadAvatar,
};
