export const printServices = [
  ["pack", "Pharma packaging"],
  ["serve", "Food boxes & menus"],
  ["care", "Patient files & pads"],
  ["brand", "Brand stationery"],
  ["tell", "Catalogs & brochures"],
  ["other", "Something else"],
];

export const acceptedArtwork = ".pdf,.ai,.cdr,.jpg,.jpeg,.png";
export const maxArtworkBytes = 3 * 1024 * 1024;

export function artworkError(file) {
  if (!file?.name) return "";
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  if (!acceptedArtwork.split(",").includes(extension)) return "Choose a PDF, AI, CDR, JPG or PNG file.";
  if (file.size > maxArtworkBytes) return "Choose an artwork file smaller than 3 MB.";
  if (file.size === 0) return "The selected artwork file is empty.";
  return "";
}

export function quoteText(data) {
  const categories = printServices.filter(([value]) => data.getAll("service").includes(value));
  const fields = [
    ["Name", data.get("name")],
    ["Company", data.get("company")],
    ["Phone", data.get("phone")],
    ["Email", data.get("email")],
    ["Print request", categories.map(([, label]) => label).join(", ")],
    ["Quantity", data.get("quantity")],
    ["Needed by", data.get("neededBy")],
    ["Size", data.get("size")],
    ["Finish", data.get("finish")],
    ["Notes", data.get("notes")],
    ["Artwork file", data.get("artwork")?.name],
  ];
  return fields
    .filter(([, value]) => typeof value === "string" && value.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`)
    .join("\n");
}
