export const GUARD_CHAIN = {
  "entry": [
    "kjerag_guard_watch"
  ],
  "main": [
    "kjerag_guard_tier2"
  ],
  "aftermath": [
    "kjerag_guard_aftermath"
  ],
  "final": [
    "kjerag_guard_tier3"
  ],
  "late": [
    "kjerag_guard_tier3_late",
    "kjerag_guard_snow_ghost",
    "kjerag_guard_snow_ghost_late"
  ]
} as const;
