// NativeGo shared script.
// 1) Marks the menu link of the page being viewed, so a visitor can always
//    see where they are. The same script is loaded by every page.
// 2) On the request page, checks the form once more before it is sent and
//    explains any problem in plain words next to the form.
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

    var form = document.getElementById("request-form");
    if (form) {
        form.addEventListener("submit", function (event) {
            var msg = document.getElementById("request-msg");
            var date = document.getElementById("traveldate").value;
            var travellers = Number(document.getElementById("travellers").value);
            var problem = "";
            if (date) {
                var today = new Date();
                today.setHours(0, 0, 0, 0);
                if (new Date(date + "T00:00:00") < today) {
                    problem = "The travel date is in the past. Please choose a date from today onwards.";
                }
            }
            if (!problem && (isNaN(travellers) || travellers < 1 || travellers > 20)) {
                problem = "Groups are 1 to 20 travellers. Please adjust the number of travellers.";
            }
            if (problem) {
                event.preventDefault();
                msg.textContent = problem;
            } else {
                msg.textContent = "Thank you. Your request is ready to send.";
            }
        });
    }
});
