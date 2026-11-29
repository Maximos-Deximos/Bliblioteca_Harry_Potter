export function extractYear(releaseDate: string): string {
  const year = releaseDate.match(/\d{4}/)?.[0]

  return year ?? 'Ano desconhecido'
}
