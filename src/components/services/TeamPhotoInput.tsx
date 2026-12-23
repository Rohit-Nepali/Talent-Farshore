export function TeamPhotoInput({ onChoose }: { onChoose: (files: FileList | null) => void }) {
  return (
    <label className="muted">
      Preview your team photos:{" "}
      <input type="file" accept="image/*" multiple onChange={(event) => onChoose(event.target.files)} />
    </label>
  );
}
