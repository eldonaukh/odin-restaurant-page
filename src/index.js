import { aboutContent } from "./about.js";
import { homeContent } from "./homepage.js";
import { menuContent } from "./menu.js";

function pageLoad() {
  function resetContent() {
    const divContent = document.querySelector("#content");
    while (divContent.firstChild) {
      divContent.removeChild(divContent.lastChild);
    }
  }
  const header = document.querySelector("header");
  header.addEventListener("click", (e) => {
    if (e.target.id === "home") {
      resetContent();
      homeContent();
      return;
    }

    if (e.target.id === "about") {
      resetContent();
      aboutContent();
      return;
    }

    if (e.target.id === "menu") {
      resetContent();
      menuContent();
      return;
    }
  });
  homeContent();
}

pageLoad();
