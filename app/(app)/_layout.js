import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "transparent" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home", // Custom label text
          tabBarLabelStyle: { fontSize: 16 },
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "list" : "list"}
              size={24}
              color={color}
            />
          ),
          tabBarActiveTintColor: "#1976d2", // Color when active
          tabBarInactiveTintColor: "gray", // Color when inactive
        }}
      />
      <Tabs.Screen
        name="Settings"
        options={{
          title: "Settings", // Custom label text
          tabBarLabelStyle: { fontSize: 16 },
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={24}
              color={color}
            />
          ),
          tabBarActiveTintColor: "#1976d2", // Color when active
          tabBarInactiveTintColor: "gray", // Color when inactive
          headerShown: false, // Hides the top header for this screen
        }}
      />
    </Tabs>
  );
}
