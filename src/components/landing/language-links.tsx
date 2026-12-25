import { languageVersions } from "@/lib/languages";

/** Links to every language version. Visitors choose; nobody is redirected by location. */
export function LanguageLinks({ label = "LANGUAGES", current }: { label?: string; current?: string }) {
  return (
    <nav aria-label={label} className="sv-langs">
      <span className="sv-label">{label}</span>
      <ul>
        {languageVersions.map((v) => (
          <li key={v.code}>
            <a href={v.path} hrefLang={v.code} lang={v.code} aria-current={v.code === current ? "page" : undefined}>
              {v.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
