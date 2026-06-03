const photos = [
  { title: "FOREST RP", text: "Машина 1", image: "images/forest01.jpg" },
  { title: "FOREST RP 2", text: "Машина 2", image: "images/forest02.jpg" },
  { title: "FOREST RP 3", text: "Машина 3", image: "images/forest03.jpg" }
];

const galleryGrid = document.querySelector("#galleryGrid");
const navLinks = document.querySelectorAll(".hud-menu__link");

galleryGrid.innerHTML = photos.map(p => `
  <article class="cyber-card">
    <img src="${p.image}" alt="${p.title}">
    <div class="cyber-card__meta">
      <h3>${p.title}</h3>
      <p>${p.text}</p>
    </div>
  </article>
`).join("");

window.addEventListener("scroll", () => {
  let current = null;
  document.querySelectorAll(".viewport-container > section").forEach(s => {
    if (window.scrollY + 180 >= s.offsetTop) current = s;
  });
  navLinks.forEach(l => {
    l.classList.toggle("is-active", current && l.getAttribute("href") === `#${current.id}`);
  });
});