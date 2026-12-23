import { CITIES, type City } from "@/content/hours";

export function CitySelect({ city, onChoose }: { city: City; onChoose: (city: City) => void }) {
  return (
    <label>
      Your team is in
      <select value={city} onChange={(event) => onChoose(event.target.value as City)}>
        {CITIES.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
    </label>
  );
}
