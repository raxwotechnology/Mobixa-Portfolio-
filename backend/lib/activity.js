/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { ActivityLog } from "../models/ActivityLog.js";
/** Records an admin action. Never throws: logging must not break the action itself. */
export async function logActivity(adminEmail, action, resourceType, resourceId = "", detail = "") {
  try {
    await ActivityLog.create({ adminEmail, action, resourceType, resourceId, detail: detail.slice(0, 240) });
  } catch (err) {
    console.error("[activity]", err);
  }
}
