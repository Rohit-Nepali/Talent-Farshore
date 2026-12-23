/** Animated logo mark. Static source: public/assets/brand/mark.svg */
export function BrandMark({ width }: { width: number }) {
  return (
    <svg className="mark" width={width} viewBox="0 0 55 44" aria-hidden="true">
      <path d="M11.57 43.7 21.59 35.73H38.48L26.32 43.7Z" fill="#4836A4" />
      <path d="M21.59 35.73 0 21.13H16.35L38.48 35.73Z" fill="#0079BF" />
      <path d="M38.48 35.73 19.88 23.49 14.01 0H30.47Z" fill="#00BDE5" />
      <path d="M38.49 35.73 34.44 17.7 38.25 11.45H54.37Z" fill="#8CDCD4" />
      <path d="M38.48 35.73H46.21V43.7H38.48Z" fill="#94C83F" />
    </svg>
  );
}
