export const AI_LIMITS = {
  free: {
    programs_per_month: 1,
    weeks_max: 8,
    regenerations: 0,
  },
  pro: {
    programs_per_month: 5,
    weeks_max: 20,
    regenerations: 10,
  },
  coach: {
    programs_per_month: -1,
    weeks_max: 52,
    regenerations: -1,
  },
} as const
