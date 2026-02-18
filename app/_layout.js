import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { Stack, useRouter } from "expo-router";

import { useAuth } from "@/src/auth/hooks/useAuth";
import { AuthProvider } from "@/src/auth/provider/AuthProvider";
import { isProfileComplete } from "@/src/services/profileService";

import database from "@/src/database";
import { DatabaseProvider } from "@nozbe/watermelondb/react";

function RootLayoutNav() {
  const { user, loading, initialized } = useAuth();

  const router = useRouter();

  const [profileComplete, setProfileComplete] = useState(null);
  const [checking, setChecking] = useState(false);

  const checkProfile = async () => {
    setChecking(true);
    try {
      if (!user?.id) {
        console.log("⚠️ User ID is not present");
        setProfileComplete(null);
        return;
      }

      const complete = await isProfileComplete(user.id);
      setProfileComplete(complete);
    } catch (error) {
      console.error("❌ Check profile error:", error);
      setProfileComplete(null);
    } finally {
      // ✅ Always stop checking
      setChecking(false);
    }
  };

  useEffect(() => {
    if (user && initialized) {
      checkProfile();
    } else if (initialized) {
      setChecking(false);
    }
  }, [user, initialized]);

  // Show loading while initializing
  if (!initialized || loading || checking) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  // Determine what to show based on state
  const showAuth = !user;
  const showOnboarding = user && profileComplete === false;
  const showApp = user && profileComplete === true;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "transparent" },
      }}
    >
      {/* ✅ Protected: Only accessible when NOT logged in */}
      <Stack.Protected guard={showAuth}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      {/* ✅ Protected: Only accessible when profile not setup */}
      <Stack.Protected guard={showOnboarding}>
        <Stack.Screen name="(onboarding)" />
      </Stack.Protected>

      {/* ✅ Protected: Only accessible when logged in & profile setup done */}
      <Stack.Protected guard={showApp}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <DatabaseProvider database={database}>
      <AuthProvider>
        <RootLayoutNav />
      </AuthProvider>
    </DatabaseProvider>
  );
}
