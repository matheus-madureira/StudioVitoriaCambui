// Ponto de entrada. Cada módulo só age se encontrar seus elementos na página.
import { initHeader } from "./modules/header.js";
import { initReveal } from "./modules/reveal.js";
import { initGallery, initVideos } from "./modules/media.js";
import { initWhatsappForm, initEmailForm } from "./modules/forms.js";
import { initRoutes } from "./modules/routes.js";
import { initConsent } from "./modules/consent.js";
import { initOrigem } from "./modules/origem.js";
import { initStacks, initFilters } from "./modules/stack.js";
import { initTracking } from "./modules/tracking.js";
import { initToTop } from "./modules/to-top.js";

document.documentElement.classList.replace("no-js", "js");

initHeader();
initReveal();
initGallery();
initVideos();
initWhatsappForm();
initEmailForm();
initRoutes();
initConsent();
initOrigem();
initStacks();
initFilters();
initTracking();
initToTop();
