/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { useEffect, useState } from "react";
import { api, errMsg } from "@/lib/client-api";

/** Loads JSON from the API once. Returns { data, error }; both are null while loading. */
export function useApi(url) {
  const [state, setState] = useState({ data: null, error: null });
  useEffect(() => {
    api(url)
      .then((data) => setState({ data, error: null }))
      .catch((e) => setState({ data: null, error: errMsg(e) }));
  }, [url]);
  return state;
}
