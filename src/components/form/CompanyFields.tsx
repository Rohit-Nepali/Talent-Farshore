import { TEAM_SIZES } from "@/content/booking";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";

/** Who is asking. Shared by the booking and contact forms. */
export function CompanyFields() {
  return (
    <>
      <TextField label="Your name" autoComplete="name" maxLength={200} required />
      <TextField label="Work email" type="email" autoComplete="email" maxLength={320} required />
      <TextField label="Company" autoComplete="organization" maxLength={200} required />
      <SelectField label="Team size" options={Object.values(TEAM_SIZES)} defaultValue={TEAM_SIZES.ELEVEN_TO_FIFTY} />
    </>
  );
}
