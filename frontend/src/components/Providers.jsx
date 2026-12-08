/**
 * Copyright (c) 2026 Pahasara Bandara, Dineth Sanjula Weerakodye and Nipun Induwara. All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { MotionConfig } from "framer-motion";
// Honors the visitor's "reduce motion" system setting for every animation on the site.
export function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
