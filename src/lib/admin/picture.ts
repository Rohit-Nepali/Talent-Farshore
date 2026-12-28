export const PICTURE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const SIZE = 256;
const QUALITY = 0.8;

/** The middle of a photo as a small square JPEG data URL. Throws an Error whose message can be shown. */
export async function squarePicture(file: File): Promise<string> {
  if (!PICTURE_TYPES.includes(file.type)) throw new Error("Choose a JPEG, PNG or WebP picture.");
  if (file.size > MAX_FILE_BYTES) throw new Error("Choose a picture smaller than 10 MB.");
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("We couldn’t read that picture. Choose another one.");
  }
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Your browser couldn’t prepare that picture. Try another browser.");
  // JPEG has no transparency; without this, clear areas turn black.
  context.fillStyle = "#fff";
  context.fillRect(0, 0, SIZE, SIZE);
  context.imageSmoothingQuality = "high";
  const side = Math.min(bitmap.width, bitmap.height);
  context.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, SIZE, SIZE);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", QUALITY);
}
