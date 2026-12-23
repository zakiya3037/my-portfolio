(() => {
  const $ = (s) => document.querySelector(s);
  const track = $("#track"),
    dots = $("#dots"),
    menu = $("#menu"),
    menuBtn = $("#menu-btn");

  // Carousel
  const step = () => track.clientWidth + 16;
  const pages = () => Math.max(1, Math.ceil((track.scrollWidth - 2) / step()));
  const page = () =>
    track.scrollLeft >= track.scrollWidth - track.clientWidth - 2
      ? pages() - 1
      : Math.round(track.scrollLeft / step());
  function update() {
    [...dots.children].forEach((d, i) => d.setAttribute("aria-current", i === page()));
    $("#prev").disabled = track.scrollLeft <= 2;
    $("#next").disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  }
  function buildDots() {
    dots.innerHTML = "";
    for (let i = 0; i < pages(); i++) {
      const dot = document.createElement("button");
      dot.setAttribute("aria-label", "Project page " + (i + 1));
      dot.addEventListener("click", () => track.scrollTo({ left: i * step() }));
      dots.append(dot);
    }
    update();
  }
  $("#prev").addEventListener("click", () => track.scrollBy({ left: -step() }));
  $("#next").addEventListener("click", () => track.scrollBy({ left: step() }));
  track.addEventListener("scroll", update);
  window.addEventListener("resize", buildDots);
  buildDots();

  // Menu and theme
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
  };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  $("#theme").addEventListener("click", () => document.documentElement.classList.toggle("light"));

  // Active link
  function markActive() {
    let current = "home";
    document.querySelectorAll("main section").forEach((s) => {
      if (s.getBoundingClientRect().top <= 160) current = s.id;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = "contact";
    menu
      .querySelectorAll("a:not(.btn)")
      .forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
  }
  window.addEventListener("scroll", markActive);
  markActive();

  // Scroll reveal
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const seen = new IntersectionObserver((items) =>
      items.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("show");
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));
  }

  $("#year").textContent = new Date().getFullYear();
})();
