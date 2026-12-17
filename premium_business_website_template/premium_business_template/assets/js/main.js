const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");
const currentPage = location.pathname.split("/").pop() || "index.html";

if (header) {
  header.innerHTML = `
  <nav class="navbar navbar-expand-lg site-nav">
    <div class="container">
      <a class="navbar-brand" href="index.html">elevate<span>.</span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-4">
          <li class="nav-item"><a class="nav-link ${currentPage === "index.html" ? "active" : ""}" href="index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link ${currentPage === "about.html" ? "active" : ""}" href="about.html">About</a></li>
          <li class="nav-item"><a class="nav-link ${currentPage === "services.html" ? "active" : ""}" href="services.html">Services</a></li>
          <li class="nav-item"><a class="nav-link ${currentPage === "contact.html" ? "active" : ""}" href="contact.html">Contact</a></li>
          <li class="nav-item ms-lg-2"><a class="btn btn-nav" href="contact.html">Let's talk <i class="bi bi-arrow-up-right ms-1"></i></a></li>
        </ul>
      </div>
    </div>
  </nav>`;
}
if (footer) {
  footer.innerHTML = `
  <footer class="site-footer"><div class="container"><div class="row g-4 align-items-start">
    <div class="col-lg-5"><a class="navbar-brand footer-brand" href="index.html">elevate<span>.</span></a><p class="footer-copy mt-3">Clear thinking. Creative solutions. Meaningful progress.</p></div>
    <div class="col-6 col-lg-2"><h6>Explore</h6><a href="about.html">About us</a><a href="services.html">Services</a><a href="contact.html">Contact</a></div>
    <div class="col-6 col-lg-2"><h6>Connect</h6><a href="mailto:hello@example.com">Email us</a><a href="#">LinkedIn</a><a href="#">Instagram</a></div>
    <div class="col-lg-3"><h6>Ready to begin?</h6><a class="footer-cta" href="contact.html">Start a conversation <i class="bi bi-arrow-up-right"></i></a></div>
  </div><div class="footer-bottom d-flex flex-wrap justify-content-between gap-2 mt-5"><span>© <span id="year"></span> Elevate Studio. All rights reserved.</span><span>Designed for what’s next.</span></div></div></footer>`;
  document.getElementById("year").textContent = new Date().getFullYear();
}
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    document.getElementById("formNote").textContent = `Thanks${name ? ", " + name : ""}! This demo form is ready to connect to your email or backend service.`;
    form.reset();
  });
}