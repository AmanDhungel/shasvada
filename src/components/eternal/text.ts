/** "Web development" -> "web development", but "AI automation" and "SEO and..." keep their capitals. */
export function midSentence(name: string): string {
  const first = name.split(" ")[0];
  return first === first.toUpperCase() ? name : name.charAt(0).toLowerCase() + name.slice(1);
}
