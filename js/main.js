// NativeGo shared script.
// Marks the menu link of the page being viewed, so a visitor can always
// see where they are. The same script is loaded by every page.
document.addEventListener("DOMContentLoaded", function () {
    var page = window.location.pathname.split("/").pop();
    if (!page) {
        page = "index.html";
    }
    var links = document.querySelectorAll("nav a");
    links.forEach(function (link) {
        if (link.getAttribute("href") === page) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });
});
