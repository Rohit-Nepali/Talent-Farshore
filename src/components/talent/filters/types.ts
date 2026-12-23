import type { TalentFilterState } from "@/lib/talent";

export interface FilterProps {
  filters: TalentFilterState;
  onChange: (change: Partial<TalentFilterState>) => void;
}
