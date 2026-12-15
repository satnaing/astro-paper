/**
 * ONOCRA — Central multilingual engine V1.0
 * Shared by headers, sidebars, footers and hub pages.
 */

import { getRelativeLocaleUrl } from "astro:i18n";

export type SiteLanguage = "en" | "de";

export type TranslationDictionary = Readonly<Record<string, string>>;

// Detect the active language.
export function getSiteLanguage(
  pathname: string,
  currentLocale?: string
): SiteLanguage {
  if (/^\/de(?:\/|$)/.test(pathname)) {
    return "de";
  }

  return currentLocale === "de" ? "de" : "en";
}

// Remove the language prefix.
export function getLocaleFreePath(pathname: string): string {
  return pathname.replace(/^\/(?:en|de)(?=\/|$)/, "").replace(/^\/+/, "");
}

// Generate a language-specific URL.
export function getLanguageURL(
  language: SiteLanguage,
  pathname: string,
  search = "",
  hash = ""
): string {
  return (
    getRelativeLocaleUrl(language, getLocaleFreePath(pathname)) + search + hash
  );
}

// Translate text using a supplied dictionary.
export function translateText(
  text: string,
  language: SiteLanguage,
  dictionary: TranslationDictionary
): string {
  if (language === "en") return text;

  const key = text.trim();

  if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
    return text.replace(key, () => dictionary[key]);
  }

  return text;
}

// Create a reusable translator for a page.
export function createTranslator(
  language: SiteLanguage,
  ...dictionaries: TranslationDictionary[]
) {
  const dictionary = Object.assign({}, ...dictionaries);

  return (text: string): string => translateText(text, language, dictionary);
}
