// Extrai o ano (4 dígitos) do campo releaseDate, qualquer que seja o formato
export function getYear(releaseDate) {
  const match = String(releaseDate ?? '').match(/\d{4}/);
  return match ? match[0] : 'Ano desconhecido';
}
