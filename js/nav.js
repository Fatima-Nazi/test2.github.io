document.getElementById("nav").innerHTML += `
<nav class="navbar navbar-expand-lg navbar-dark custom-navbar">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">
            <img src="imagefolder/1st piclogo.png" alt="Logo" width="50">
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link" href="Home.html">Home</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="About.html">About</a>
              </li>
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="Brand.html" id="servicesDropdown" role="button" aria-expanded="false" onclick="toggleBrandsDropdown(event)">
                  Brands
                </a>
                <ul class="dropdown-menu" aria-labelledby="servicesDropdown">
                  <li><a class="dropdown-item" href="Apple.html">Apple</a></li>
                  <li><a class="dropdown-item" href="Oppo.html">Oppo</a></li>
                  <li><a class="dropdown-item" href="Vivo.html">Vivo</a></li>
                  <li><a class="dropdown-item" href="Samsung.html">Samsung</a></li>
                  <li><a class="dropdown-item" href="Tecno.html">Tecno</a></li>
                  <li><a class="dropdown-item" href="Infinix.html">Infinix</a></li>
                  <li><a class="dropdown-item" href="brands.html">View All Brands</a></li>
                </ul>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="Comparison.html">Comparison</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="Contact.html">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
`;

// Function to toggle dropdown and navigate to brands.html
function toggleBrandsDropdown(event) {
    event.preventDefault(); // Prevent default anchor behavior
    const dropdownMenu = document.getElementById("servicesDropdown").nextElementSibling;
    if (dropdownMenu.classList.contains('show')) {
        // If dropdown is already shown, navigate to brands.html
        window.location.href = 'brands.html';
    } else {
        // Otherwise, show the dropdown
        dropdownMenu.classList.toggle('show');
    }
}



// Initialize Swiper
var swiper = new Swiper(".mySwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: true,
  },
  pagination: {
      el: ".swiper-pagination",
  },
});

// Product Filter Functionality
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.filter button');
  const productCards = document.querySelectorAll('.product-card');

  buttons.forEach(button => {
      button.addEventListener('click', () => {
          const category = button.id;
          filterProducts(category);
      });
  });

  function filterProducts(category) {
      productCards.forEach(card => {
          card.style.display = category === 'all' || card.getAttribute('data-category') === category ? 'block' : 'none';
      });
  }

  const addToCartButtons = document.querySelectorAll('.add-to-cart');

  addToCartButtons.forEach(button => {
      button.addEventListener('click', () => {
          alert('Product added to cart!');
      });
  });
});
