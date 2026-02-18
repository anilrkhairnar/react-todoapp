import { Model } from "@nozbe/watermelondb";
import { date, field } from "@nozbe/watermelondb/decorators";

export default class Todo extends Model {
  static table = "todos";

  @field("title") title;
  @field("notes") notes;
  @field("is_completed") isCompleted;
  @date("due_date") dueDate;
  @date("created_at") createdAt;
  @date("updated_at") updatedAt;
}
