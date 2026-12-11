// Fotos otimizadas geradas por scripts/fotos.py em public/img/web.
// Arquivos estáticos comuns: funcionam em qualquer hospedagem, sem serviço de imagens.
export const PHOTO_WIDTHS = [480, 800, 1200, 1600] as const

export function photo(file: string, width: number) {
  const stem = file.replace(/\.[a-z]+$/i, '')
  const size = PHOTO_WIDTHS.find(candidate => candidate >= width) ?? PHOTO_WIDTHS[PHOTO_WIDTHS.length - 1]
  return `/img/web/${stem}-${size}.webp`
}

export function photoSet(file: string, widths: readonly number[] = PHOTO_WIDTHS) {
  return widths.map(width => `${photo(file, width)} ${width}w`).join(', ')
}
