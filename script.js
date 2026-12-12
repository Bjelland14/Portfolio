const projects = [
  {
    number: "01",
    title: "CSS Frameworks",
    teaser:
      "A responsive social media UI built with Bootstrap, with a custom Sass theme and login, feed and profile pages.",
    tech: ["Bootstrap", "Sass", "HTML"],
    result: "AI usage documented in its own AI log",
    image: "assets/thumbnails/css-frameworks.webp",
    article: "projects/css-frameworks.html"
  },
  {
    number: "02",
    title: "Online Shop",
    teaser:
      "An online shop built with React and TypeScript, with search, sorting, a cart that remembers items, and checkout.",
    tech: ["React", "TypeScript", "Vite"],
    result: "AI usage documented in its own AI log",
    image: "assets/thumbnails/online-shop.webp",
    article: "projects/online-shop.html"
  },
  {
    number: "03",
    title: "Auction House",
    teaser:
      "A student auction platform built with TypeScript and Bootstrap, where users create listings and place bids.",
    tech: ["TypeScript", "Bootstrap", "REST API"],
    result: "AI usage documented in its own AI log",
    image: "assets/thumbnails/auction-house.webp",
    article: "projects/auction-house.html"
  }
];

const container = document.getElementById("projects-container");

projects.forEach((project) => {
  const card = document.createElement("article");
  card.classList.add("teaser-card");

  const tags = project.tech.map((t) => `<li>${t}</li>`).join("");
  const result = project.result
    ? `<p class="project-result">${project.result}</p>`
    : "";

  card.innerHTML = `
    <a href="${project.article}">
      <span class="teaser-number" aria-hidden="true">#${project.number}</span>
      <img src="${project.image}" alt="Screenshot of the ${project.title} project">
      <div class="teaser-body">
        <h3>${project.title}</h3>
        <p class="teaser-text">${project.teaser}</p>
        ${result}
        <ul class="project-tech" aria-label="Built with">${tags}</ul>
        <span class="teaser-more">Read more <span aria-hidden="true">→</span></span>
      </div>
    </a>
  `;

  container.appendChild(card);
});