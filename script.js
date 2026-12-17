
/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    const open = navbar.classList.toggle("active");

    menuToggle.textContent = open ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Close menu" : "Open menu"
    );
  });

  navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* COPYRIGHT YEAR */

document.querySelectorAll(".year").forEach(element => {
  element.textContent = new Date().getFullYear();
});

/* PRODUCT INFORMATION */

const products = {
  classic: {
    name: "Classic Collection",
    image: "images/watch1.jpg",
    description:
      "Explore this classic timepiece style, designed for an elegant and timeless appearance."
  },
  elegant: {
    name: "Elegant Collection",
    image: "images/watch2.jpg",
    description:
      "Discover an elegant watch style for special occasions and everyday sophistication."
  },
  sport: {
    name: "Sport Collection",
    image: "images/watch3.jpg",
    description:
      "Explore a bold, sport-inspired timepiece style for an active and confident look."
  }
};

const detailContainer = document.getElementById("productDetail");

if (detailContainer) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = products[id];

  if (product) {
    document.title = product.name + " | ROLEX TIMEPIECE";

    detailContainer.innerHTML = `
      <div>
        <img src="rolex-yacht-master-42-falcons-eye-dial-m226659-0004-mamic-1970.jpg" alt="${product.name}">
      </div>
      <div>
        <p class="eyebrow">ROLEX TIMEPIECE COLLECTION</p>
        <h1>Yacht-Master 42</h1>
        <p>The Ouster Perpetual Yacht-Master 42 in 18 ct yellow gold with a black dial and an Oysterflex bracelet.</p>
        <a class="btn" href="contact.html">Ask About This Watch →</a>
        <p><a href="products.html">← Back to Products</a></p>
      </div>
    `;
  } else {
    detailContainer.innerHTML = `
      <div>
        <h1>Product Not Found</h1>
        <p>Please select a watch from our collection.</p>
        <a class="btn" href="products.html">View Products</a>
      </div>
    `;
  }
}

/* CONTACT FORM VALIDATION */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please complete all fields.";
      formStatus.style.color = "#b42318";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.style.color = "#b42318";
      return;
    }

    formStatus.textContent =
      "Thank you, " + name +
      "! Your form is valid. Connect an email service to receive inquiries.";

    formStatus.style.color = "#28783e";

    // This demonstration validates but does not send or store messages.
  });
}
