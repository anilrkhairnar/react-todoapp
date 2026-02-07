import { Model } from "@nozbe/watermelondb";
import { date, field } from "@nozbe/watermelondb/decorators";

export default class Todo extends Model {
  static table = "todos";

  @field("title") title;
  @field("is_completed") isCompleted;
  @date("created_at") createdAt;
}
