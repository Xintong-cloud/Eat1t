export function imgUrl(prompt, imageSize = "square") {
  const base = "https://coresg-normal.trae.ai/api/ide/v1/text_to_image";
  const q = `prompt=${encodeURIComponent(prompt)}&image_size=${encodeURIComponent(imageSize)}`;
  return `${base}?${q}`;
}

