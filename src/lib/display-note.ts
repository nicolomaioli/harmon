export function displayNote(note: string) {
  return note.replaceAll("#", "♯").replaceAll("b", "♭");
}
