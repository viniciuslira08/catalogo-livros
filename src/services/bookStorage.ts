const STORAGE_KEY = "catalogo-livros:ids";

export function getSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string");
  } catch (error) {
    console.error("Erro ao ler os ids salvos:", error);
    return [];
  }
}

function saveIds(ids: string[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export function addSavedId(id: string): void {
  const ids = getSavedIds();
  if (!ids.includes(id)) {
    saveIds([...ids, id]);
  }
}

export function removeSavedId(id: string): void {
  saveIds(getSavedIds().filter((savedId) => savedId !== id));
}