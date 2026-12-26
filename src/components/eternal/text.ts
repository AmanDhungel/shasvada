/** "Web development" -> "web development", but "AI automation", "AI-powered..." and "SEO and..." keep their capitals. */
export function midSentence(name: string): string {
  return /^[A-Z]{2}/.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1);
}
