const root = document.documentElement;
const body = document.body;
const header = document.querySelector(".site-header");
const loader = document.querySelector(".loader");
const priceRange = document.querySelector("#priceRange");
const priceValue = document.querySelector("#priceValue");
const propertyGrid = document.querySelector("#propertyGrid");
const compareBoard = document.querySelector("#compareBoard");
const savedDrawer = document.querySelector("#savedDrawer");
const savedList = document.querySelector("#savedList");
const recentList = document.querySelector("#recentList");
const detailModal = document.querySelector("#detailModal");
const detailContent = document.querySelector("#detailContent");

const properties = [
  {
    id: "aurora-penthouse",
    title: "Aurora Sky Penthouse",
    price: "$12,800,000",
    location: "Tribeca, New York",
    beds: 5,
    baths: 6,
    area: "7,850 sq.ft",
    status: "Private Listing",
    type: "Penthouse",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1100&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1300&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    amenities: ["Private elevator", "Sky terrace", "Wine room", "Doorman", "Smart home"],
    roi: "8.4%"
  },
  {
    id: "laguna-estate",
    title: "Laguna Waterfront Estate",
    price: "$18,400,000",
    location: "Malibu, California",
    beds: 7,
    baths: 9,
    area: "11,300 sq.ft",
    status: "New Arrival",
    type: "Waterfront Estate",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1100&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1300&q=80",
      "https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    amenities: ["Ocean frontage", "Cinema", "Wellness spa", "Guest house", "Boat access"],
    roi: "10.1%"
  },
  {
    id: "one-biscayne",
    title: "One Biscayne Residences",
    price: "$7,950,000",
    location: "Brickell, Miami",
    beds: 4,
    baths: 5,
    area: "5,420 sq.ft",
    status: "Move-in Ready",
    type: "Luxury Condo",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1300&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600607688066-890987f18a86?auto=format&fit=crop&w=900&q=80"
    ],
    amenities: ["Bay views", "Owner lounge", "Pool deck", "Valet", "Fitness club"],
    roi: "9.7%"
  },
  {
    id: "mayfair-house",
    title: "Mayfair Heritage House",
    price: "$21,600,000",
    location: "Mayfair, London",
    beds: 6,
    baths: 7,
    area: "9,100 sq.ft",
    status: "Off Market",
    type: "Townhouse",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1100&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1300&q=80",
      "https://images.unsplash.com/photo-1600566752734-2a0dbbd8e8ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600607687929-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    amenities: ["Private garden", "Library", "Staff quarters", "Security", "Car lift"],
    roi: "7.9%"
  },
  {
    id: "marina-tower",
    title: "Marina Corporate Tower",
    price: "$34,000,000",
    location: "Dubai Marina, Dubai",
    beds: "Office",
    baths: 12,
    area: "46,000 sq.ft",
    status: "Investment",
    type: "Commercial Tower",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1100&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1300&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"
    ],
    amenities: ["Long leases", "Retail podium", "Metro access", "Valet", "Concierge"],
    roi: "12.6%"
  },
  {
    id: "lake-como-villa",
    title: "Villa Bellavista",
    price: "$15,900,000",
    location: "Lake Como, Italy",
    beds: 8,
    baths: 8,
    area: "12,600 sq.ft",
    status: "Exclusive",
    type: "Historic Villa",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1100&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1300&q=80",
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    amenities: ["Lake dock", "Olive grove", "Pool", "Restored frescoes", "Guest suites"],
    roi: "8.9%"
  }
];

let saved = new Set(JSON.parse(localStorage.getItem("primeSaved") || "[]"));
let compared = new Set();
let recent = JSON.parse(localStorage.getItem("primeRecent") || "[]");

function moneyToNumber(value) {
  return Number(value.replace(/[$,]/g, ""));
}

function saveState() {
  localStorage.setItem("primeSaved", JSON.stringify([...saved]));
  localStorage.setItem("primeRecent", JSON.stringify(recent));
}

function formatPropertyMini(property) {
  return `
    <article class="mini-property">
      <img src="${property.image}" alt="${property.title}" />
      <div><strong>${property.title}</strong><br /><span>${property.price} · ${property.location}</span></div>
    </article>
  `;
}

function renderSaved() {
  const savedProperties = properties.filter((property) => saved.has(property.id));
  savedList.innerHTML = savedProperties.length
    ? savedProperties.map(formatPropertyMini).join("")
    : "<p>No saved properties yet.</p>";

  const recentProperties = recent
    .map((id) => properties.find((property) => property.id === id))
    .filter(Boolean);
  recentList.innerHTML = recentProperties.length
    ? recentProperties.map(formatPropertyMini).join("")
    : "<p>Your viewed properties will appear here.</p>";
}

function renderProperties() {
  propertyGrid.innerHTML = properties
    .map(
      (property) => `
        <article class="property-card reveal" data-id="${property.id}">
          <div class="property-image">
            <img src="${property.image}" alt="${property.title}" loading="lazy" />
            <span class="status-pill">${property.status}</span>
            <button class="favorite ${saved.has(property.id) ? "active" : ""}" type="button" aria-label="Save ${property.title}" data-action="save">♡</button>
            <button class="compare-toggle" type="button" data-action="compare">Compare</button>
          </div>
          <div class="property-body">
            <span class="property-price">${property.price}</span>
            <h3>${property.title}</h3>
            <p>${property.location}</p>
            <div class="property-meta">
              <span>${property.beds} Beds</span>
              <span>${property.baths} Baths</span>
              <span>${property.area}</span>
            </div>
            <button class="quick-view" type="button" data-action="details">Quick View</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderComparison() {
  const selected = [...compared].map((id) => properties.find((property) => property.id === id)).filter(Boolean);
  if (!selected.length) {
    compareBoard.innerHTML = "<p>Select up to three properties from the cards above to compare price, area, location, and amenities.</p>";
    return;
  }

  compareBoard.innerHTML = `
    <table class="compare-table">
      <thead><tr><th>Metric</th>${selected.map((property) => `<th>${property.title}</th>`).join("")}</tr></thead>
      <tbody>
        <tr><td>Price</td>${selected.map((property) => `<td>${property.price}</td>`).join("")}</tr>
        <tr><td>Area</td>${selected.map((property) => `<td>${property.area}</td>`).join("")}</tr>
        <tr><td>Location</td>${selected.map((property) => `<td>${property.location}</td>`).join("")}</tr>
        <tr><td>Type</td>${selected.map((property) => `<td>${property.type}</td>`).join("")}</tr>
        <tr><td>ROI</td>${selected.map((property) => `<td>${property.roi}</td>`).join("")}</tr>
        <tr><td>Amenities</td>${selected.map((property) => `<td>${property.amenities.join(", ")}</td>`).join("")}</tr>
      </tbody>
    </table>
  `;
}

function openDetails(property) {
  recent = [property.id, ...recent.filter((id) => id !== property.id)].slice(0, 4);
  saveState();
  renderSaved();

  detailContent.innerHTML = `
    <div class="detail-gallery">
      <img src="${property.gallery[0]}" alt="${property.title}" />
      <div class="stack">
        <img src="${property.gallery[1]}" alt="${property.title} interior" />
        <img src="${property.gallery[2]}" alt="${property.title} amenity" />
      </div>
    </div>
    <div class="detail-layout">
      <section>
        <p class="eyebrow">${property.status}</p>
        <h2>${property.title}</h2>
        <p><strong>${property.price}</strong> · ${property.location}</p>
        <p>
          A rare ${property.type.toLowerCase()} positioned for privacy, architectural distinction,
          and enduring value. The residence pairs grand entertaining rooms with private wellness,
          smart-home systems, refined materials, and white-glove building services.
        </p>
        <h3>Amenities</h3>
        <div class="amenity-list">${property.amenities.map((amenity) => `<span>${amenity}</span>`).join("")}</div>
        <h3>Interactive floor plan</h3>
        <div class="floor-plan" aria-label="Interactive floor plan preview"></div>
      </section>
      <aside>
        <section>
          <h3>Mortgage snapshot</h3>
          <p>Estimated monthly payment from the calculator can be refined after preferred financing terms are confirmed.</p>
        </section>
        <section>
          <h3>Location map</h3>
          <div class="map-visual"><span class="pin home" style="left: 50%; top: 50%">Estate</span><span class="pin" style="left: 68%; top: 35%">Dining</span><span class="pin" style="left: 36%; top: 64%">School</span></div>
        </section>
        <div class="agent-contact">
          <h3>Agent contact</h3>
          <p>Sophia Laurent<br />Senior Private Client Advisor<br />+1 212 555 0184</p>
        </div>
        <div class="detail-actions">
          <button type="button">Download Brochure</button>
          <button type="button">Schedule Visit</button>
        </div>
      </aside>
    </div>
  `;

  detailModal.classList.add("open");
  body.classList.add("no-scroll");
}

function calculateEmi() {
  const loan = Number(document.querySelector("#loanAmount").value || 0);
  const downPayment = Number(document.querySelector("#downPayment").value || 0);
  const rate = Number(document.querySelector("#interestRate").value || 0) / 12 / 100;
  const months = Number(document.querySelector("#loanYears").value || 0) * 12;
  const principal = Math.max(loan - downPayment, 0);
  const emi = rate && months ? (principal * rate * (1 + rate) ** months) / ((1 + rate) ** months - 1) : principal / Math.max(months, 1);
  document.querySelector("#emiOutput").textContent = `${emi.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  })} / month`;
}

function animateCounters(entry) {
  entry.target.querySelectorAll("[data-counter]").forEach((item) => {
    const target = Number(item.dataset.counter);
    const suffix = target === 98 ? "%" : target === 4200 ? "+" : "";
    const duration = 1300;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      item.textContent = `${Math.floor(target * progress).toLocaleString()}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      if (entry.target.classList.contains("stats-grid")) animateCounters(entry);
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
);

function observeReveals() {
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((item) => revealObserver.observe(item));
}

function updateScrollEffects() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  root.style.setProperty("--scroll-progress", `${maxScroll ? (scrollY / maxScroll) * 100 : 0}%`);
  header.classList.toggle("scrolled", scrollY > 60);

  const media = document.querySelector(".hero-media");
  if (media && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    media.style.transform = `scale(1.04) translate3d(0, ${scrollY * 0.08}px, 0)`;
  }
}

renderProperties();
renderComparison();
renderSaved();
observeReveals();
calculateEmi();
updateScrollEffects();

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hidden"), 450);
});

window.addEventListener("scroll", updateScrollEffects, { passive: true });
window.addEventListener("resize", updateScrollEffects, { passive: true });

priceRange.addEventListener("input", () => {
  priceValue.textContent = `$${Number(priceRange.value).toFixed(1)}M`;
});

document.querySelectorAll(".segmented button").forEach((button) => {
  button.addEventListener("click", () => {
    button.parentElement.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

propertyGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".property-card");
  if (!card) return;
  const property = properties.find((item) => item.id === card.dataset.id);
  const action = event.target.dataset.action;

  if (action === "save") {
    saved.has(property.id) ? saved.delete(property.id) : saved.add(property.id);
    saveState();
    renderProperties();
    observeReveals();
    renderSaved();
    savedDrawer.classList.add("open");
    return;
  }

  if (action === "compare") {
    if (compared.has(property.id)) compared.delete(property.id);
    else if (compared.size < 3) compared.add(property.id);
    renderComparison();
    return;
  }

  if (action === "details" || event.target.closest(".property-body")) {
    openDetails(property);
  }
});

document.querySelector(".theme-toggle").addEventListener("click", () => {
  body.classList.toggle("dark");
  document.querySelector(".theme-toggle").textContent = body.classList.contains("dark") ? "☀" : "☾";
});

document.querySelector(".sticky-inquiry").addEventListener("click", () => {
  document.querySelector("#consultation").scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelector(".whatsapp").addEventListener("click", () => {
  savedDrawer.classList.add("open");
});

document.querySelector(".drawer-close").addEventListener("click", () => savedDrawer.classList.remove("open"));

document.querySelector(".modal-close").addEventListener("click", () => {
  detailModal.classList.remove("open");
  body.classList.remove("no-scroll");
});

detailModal.addEventListener("click", (event) => {
  if (event.target === detailModal) {
    detailModal.classList.remove("open");
    body.classList.remove("no-scroll");
  }
});

document.querySelectorAll("#loanAmount, #downPayment, #interestRate, #loanYears").forEach((input) => {
  input.addEventListener("input", calculateEmi);
});

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.classList.add("submitted");
    setTimeout(() => form.classList.remove("submitted"), 700);
  });
});

let testimonialIndex = 0;
setInterval(() => {
  const testimonials = [...document.querySelectorAll(".testimonial")];
  testimonials[testimonialIndex].classList.remove("active");
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  testimonials[testimonialIndex].classList.add("active");
}, 4200);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    detailModal.classList.remove("open");
    savedDrawer.classList.remove("open");
    body.classList.remove("no-scroll");
  }
});
