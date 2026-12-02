/** Work filtering rules shared by the carousel and any future API-backed view. */
export function matchesWorkCategory(
  cardCategory: string | undefined,
  selectedCategory: string | undefined,
): boolean {
  return !selectedCategory || selectedCategory === "all" || cardCategory === selectedCategory;
}
