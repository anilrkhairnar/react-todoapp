import AsyncStorage from "@react-native-async-storage/async-storage";
import backfillV2 from "./v2";

const BACKFILL_KEY = "db_backfill_version";

export async function runBackfills(database, schemaVersion) {
  const lastBackfilled = Number(await AsyncStorage.getItem(BACKFILL_KEY)) || 0;

  if (lastBackfilled >= schemaVersion) {
    return;
  }

  if (lastBackfilled < 2 && schemaVersion >= 2) {
    await backfillV2(database);
    await AsyncStorage.setItem(BACKFILL_KEY, "2");
  }

  // future versions:
  // if (lastBackfilled < 3 && schemaVersion >= 3) { ... }
}
