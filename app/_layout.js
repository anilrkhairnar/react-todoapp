import { Stack } from "expo-router";

import database from "@/src/database";
import { DatabaseProvider } from "@nozbe/watermelondb/react";

export default function RootLayout() {
  return (
    <DatabaseProvider database={database}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "transparent" },
        }}
      />
    </DatabaseProvider>
  );
}
