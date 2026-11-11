import { ActivityLog } from "@/models/ActivityLog";

/** Records an admin action. Never throws: logging must not break the action itself. */
export async function logActivity(
  adminEmail: string,
  action: string,
  resourceType: string,
  resourceId = "",
  detail = ""
) {
  try {
    await ActivityLog.create({ adminEmail, action, resourceType, resourceId, detail: detail.slice(0, 240) });
  } catch (err) {
    console.error("[activity]", err);
  }
}
