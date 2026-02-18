import { Model } from "@nozbe/watermelondb";
import { date, field, readonly } from "@nozbe/watermelondb/decorators";

export default class Profile extends Model {
  static table = "profiles";

  @field("user_id") userId;
  @field("email") email;
  @field("full_name") fullName;
  @field("avatar_url") avatarUrl;

  @readonly @date("created_at") createdAt;
  @readonly @date("updated_at") updatedAt;
}
