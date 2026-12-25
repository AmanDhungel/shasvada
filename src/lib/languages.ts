/**
 * The language versions of the "work with us from abroad" page. They are
 * versions of one page, so each lists all of them (itself included) in its
 * hreflang links. The home page is written for Nepal and is not in the set.
 */

export type LanguageVersion = {
  /** hreflang and `lang` value. */
  code: string;
  path: string;
  /** The language's own name, for the language links. */
  label: string;
};

export const languageVersions: LanguageVersion[] = [
  { code: "en", path: "/international", label: "English" },
  { code: "en-AU", path: "/australia", label: "English (Australia)" },
  { code: "zh-Hans", path: "/zh", label: "简体中文" },
  { code: "es", path: "/es", label: "Español" },
  { code: "ja", path: "/ja", label: "日本語" },
  { code: "fr", path: "/fr", label: "Français" },
];

/** For `alternates.languages`. x-default is where readers of any other language go. */
export const languageAlternates: Record<string, string> = {
  ...Object.fromEntries(languageVersions.map((v) => [v.code, v.path])),
  "x-default": "/international",
};
