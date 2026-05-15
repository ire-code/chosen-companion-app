export function useExplorerLevel(progress) {
  if (!progress) return "Sin nivel"

  const total =
    progress.charactersViewed +
    progress.objectsViewed +
    progress.reflectionsViewed

  if (total < 3) return "Explorador inicial"
  if (total < 8) return "Explorador activo"
  if (total < 15) return "Explorador avanzado"
  return "Explorador experto"
}