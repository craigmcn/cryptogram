import { config, dom, library } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import {
  faArrowsRotate,
  faCircleInfo,
  faCirclePlay,
  faPenToSquare,
} from "@fortawesome/sharp-duotone-light-svg-icons";

// The CSP (netlify.toml) has no 'unsafe-inline' in style-src, so Font Awesome's
// CSS is bundled from this import instead of injected as a <style> at runtime.
config.autoAddCss = false;

library.add(faArrowsRotate, faCircleInfo, faCirclePlay, faPenToSquare);

// One-shot conversion of index.html's static markup (no kit, no dom.watch()),
// so icons added to the DOM later won't be converted.
export function initIcons() {
  return dom.i2svg();
}
