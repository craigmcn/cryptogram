import { clear, clearRestart, load, restart, start } from "./actions";
import { initIcons } from "./icons";
import { initPwa } from "./pwa";

initIcons();
initPwa();

document.getElementById("enter-cryptogram").addEventListener("submit", start);
document.getElementById("clear-button").addEventListener("click", clear);

document.getElementById("edit-button").addEventListener("click", restart);
document.getElementById("new-button").addEventListener("click", clearRestart);

load();
