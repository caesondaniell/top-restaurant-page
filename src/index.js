import "./styles.css";
import { content, btns } from "./utilities.js";
import loadHome from "./home-page.js";
import loadMenu from "./menu-page.js";
import loadAbout from "./about-page.js";
import loadContact from "./contact-page.js";

btns.forEach(btn => {
    btn.addEventListener("click", () => {
        content.innerHTML = "";
        switch (btn.textContent) {
            case "home":
                loadHome();
                break;
            case "about":
                loadAbout();
                break;
            case "menu":
                loadMenu();
                break;
            case "contact":
                loadContact();
                break;
        };
    });
});

loadHome();