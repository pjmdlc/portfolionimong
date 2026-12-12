
var skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Java",
  "C++",
  "C#"
];


var projects = [
  {
    title: "Portfolio Website",
    description: "My first website, made with HTML, CSS, and JavaScript.",
    link: "#"
  },
  {
    title: "Projects",
    description: "I'm currently looking for the things that i've worked on.",
    link: "https://github.com/pjmdlc"
  },
  {
    title: "Repository",
    description: "I'll put it on my GitHub repository whenever I found it.",
    link: "https://github.com/pjmdlc"
  }
];

document.documentElement.className += " js";

document.addEventListener("DOMContentLoaded", function () {


  var skillsList = document.getElementById("skillsList");
  if (skillsList) {
    for (var s = 0; s < skills.length; s++) {
      var item = document.createElement("li");
      item.textContent = skills[s];
      skillsList.appendChild(item);
    }
  }


  var projectsList = document.getElementById("projectsList");
  if (projectsList) {
    for (var p = 0; p < projects.length; p++) {
      var project = projects[p];

      var card = document.createElement("article");
      card.className = "project";

      var title = document.createElement("h3");
      title.textContent = project.title;
      card.appendChild(title);

      var text = document.createElement("p");
      text.textContent = project.description;
      card.appendChild(text);

      if (project.link) {
        var link = document.createElement("a");
        link.className = "project-link";
        link.href = project.link;
        link.textContent = "View project";
        if (project.link.indexOf("http") === 0) {
          link.target = "_blank";
          link.rel = "noopener";
        }
        card.appendChild(link);
      }

      projectsList.appendChild(card);
    }
  }


  var menuButton = document.getElementById("menuButton");
  var navLinks = document.getElementById("navLinks");
  var nav = navLinks.parentNode;
  var links = navLinks.getElementsByTagName("a");

  function openMenu() {
    nav.className = "open";
    menuButton.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    nav.className = "";
    menuButton.setAttribute("aria-expanded", "false");
  }

  menuButton.addEventListener("click", function (event) {
    event.stopPropagation();
    if (nav.className === "open") {
      closeMenu();
    } else {
      openMenu();
    }
  });


  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", closeMenu);
  }


  document.addEventListener("click", function (event) {
    if (!nav.contains(event.target) && event.target !== menuButton) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" || event.keyCode === 27) {
      closeMenu();
    }
  });


  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) {
      closeMenu();
    }
  });


  var sectionIds = ["home", "about", "skills", "projects", "contact"];
  var ticking = false;

  function getScrollTop() {
    return window.pageYOffset || document.documentElement.scrollTop;
  }

  function updateActiveLink() {
    var current = "home";
    var position = getScrollTop() + 140;

    for (var a = 0; a < sectionIds.length; a++) {
      var section = document.getElementById(sectionIds[a]);
      if (section && position >= section.offsetTop) {
        current = sectionIds[a];
      }
    }


    if (window.innerHeight + getScrollTop() >= document.documentElement.scrollHeight - 2) {
      current = "contact";
    }

    for (var b = 0; b < links.length; b++) {
      if (links[b].getAttribute("href") === "#" + current) {
        links[b].className = "active";
      } else {
        links[b].className = "";
      }
    }
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(updateActiveLink);
      } else {
        updateActiveLink();
      }
    }
  });

  updateActiveLink();


  var years = document.getElementsByClassName("year");
  for (var y = 0; y < years.length; y++) {
    years[y].textContent = new Date().getFullYear();
  }
});
