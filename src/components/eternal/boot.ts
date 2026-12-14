/** Shared by the root layout (server) and the motion director (client). */

/** Session flag: the intro loader plays once per visit. */
export const INTRO_KEY = "sv-intro-seen";
export const LOADED_EVENT = "sv:loaded";

/**
 * Runs before first paint (inline in the root layout). Marks the page as
 * JS-enabled so reveal animations start hidden, and skips the intro on repeat
 * views in the same session or when the visitor prefers reduced motion.
 */
export const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('sv-js');var r=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(r||sessionStorage.getItem('${INTRO_KEY}'))d.classList.add('sv-nointro');}catch(e){}})();`;
