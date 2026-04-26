import { HomePage } from "../pages/HomePage.js";
import { DetailPage } from "../pages/DetailPage.js";

export function router() {
  const hash = window.location.hash || "#/";

  if (hash === "#/") {
    HomePage();
    return;
  }

  if (hash.startsWith("#/launch/")) {
    const id = hash.replace("#/launch/", "");
    DetailPage(id);
    return;
  }

  HomePage();
}