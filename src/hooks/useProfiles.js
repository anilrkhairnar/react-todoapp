import { profilesCollection } from "@/src/database";
import { Q } from "@nozbe/watermelondb";
import { router } from "expo-router";
import { useEffect, useState } from "react";

export const useProfiles = (user) => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    console.log("user: ", user);
    if (user === null) {
      router.dismissTo("/");
      return;
    }
    // ✅ Subscribe to profile changes
    const subscription = profilesCollection
      .query(Q.where("user_id", user?.id))
      .observe()
      .subscribe((profiles) => {
        if (profiles.length > 0) {
          setProfile(profiles[0]);
        }
      });

    return () => subscription.unsubscribe();
  }, [user]);

  return { profile };
};
