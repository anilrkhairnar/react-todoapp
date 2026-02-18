import { useAuth } from "@/src/auth/hooks/useAuth";
import { Colors } from "@/src/constants/Colors";
import { getLocalProfile } from "@/src/services/profileService";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { profilesCollection } from "@/src/database";
import { Q } from "@nozbe/watermelondb";
import { router } from "expo-router";

export default function SettingsScreen() {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState(null);

  const loadProfile = async () => {
    if (user) {
      const localProfile = await getLocalProfile(user.id);
      setProfile(localProfile);
    }
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await signOut();
        },
      },
    ]);
  };

  useEffect(() => {
    if (user !== null) {
      loadProfile();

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
    } else {
      return router.dismissTo("/");
    }
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.userInfo}>
          {profile?.avatarUrl ? (
            <Image source={{ uri: profile.avatarUrl }} style={styles.avatar} />
          ) : (
            <Ionicons
              name="person-circle-outline"
              size={64}
              color={Colors.primary}
            />
          )}
          <Text style={styles.userName}>
            {profile?.fullName || user?.email}
          </Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  userInfo: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 40,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 8,
  },
  userEmail: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  userName: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 12,
    color: Colors.textPrimary,
  },
  logoutButton: {
    flexDirection: "row",
    backgroundColor: Colors.error,
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
