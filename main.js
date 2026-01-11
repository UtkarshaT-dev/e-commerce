const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const navSearch = document.getElementById("nav-search");

navSearch.addEventListener("click", (e) => {
  navSearch.classList.toggle("open");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__content div", {
  duration: 1000,
  delay: 500,
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__content p", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".deals__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".about__image img", {
  ...scrollRevealOption,
  origin: "right",
});

const swiper = new Swiper(".swiper", {
  loop: true,
});

// Cart and Wishlist Storage
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Update Badge Counts
function updateBadges() {
  document.getElementById('cart-count').textContent = cart.length;
  document.getElementById('wishlist-count').textContent = wishlist.length;
}

// Save to localStorage
function saveData() {
  localStorage.setItem('cart', JSON.stringify(cart));
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateBadges();
}

// Get Product Info
function getProductInfo(productCard) {
  return {
    name: productCard.querySelector('h4').textContent,
    price: parseFloat(productCard.querySelector('p').textContent.replace('$', '')),
    image: productCard.querySelector('.product__image').src,
    id: productCard.querySelector('h4').textContent.toLowerCase().replace(/\s+/g, '-')
  };
}

// Image Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.querySelector('.lightbox__caption');
const lightboxClose = document.querySelector('.lightbox__close');

// Add click event to all product images
document.querySelectorAll('.product__image').forEach(img => {
  img.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent card click
    lightbox.style.display = 'block';
    lightboxImg.src = img.src;
    lightboxCaption.innerHTML = img.alt;
  });
});

// Close lightbox
lightboxClose.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

// Contact Modal
const contactModal = document.getElementById('contact-modal');
const contactLink = document.getElementById('contact-link');
const modalClose = document.querySelector('.modal__close');
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

// Open contact modal
contactLink.addEventListener('click', (e) => {
  e.preventDefault();
  contactModal.style.display = 'block';
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

// Close modal
modalClose.addEventListener('click', () => {
  contactModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === contactModal) {
    contactModal.style.display = 'none';
  }
});

// Handle contact form submission
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Show success message
  contactForm.style.display = 'none';
  formSuccess.style.display = 'flex';
  
  // Reset form and close modal after 3 seconds
  setTimeout(() => {
    contactForm.reset();
    contactForm.style.display = 'flex';
    formSuccess.style.display = 'none';
    contactModal.style.display = 'none';
  }, 3000);
});

// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  
  // Save preference
  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// Add to Cart functionality (simple alert for now)
document.querySelectorAll('.btn-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const productCard = btn.closest('.product__card');
    const product = getProductInfo(productCard);
    
    // Check if already in cart
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    saveData();
    
    // Create a simple notification
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `<i class="ri-checkbox-circle-fill"></i> ${product.name} added to cart!`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  });
});

// View Details button (opens lightbox)
document.querySelectorAll('.btn-view').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const productCard = btn.closest('.product__card');
    const productImg = productCard.querySelector('.product__image');
    
    lightbox.style.display = 'block';
    lightboxImg.src = productImg.src;
    lightboxCaption.innerHTML = productImg.alt;
  });
});

// Wishlist Functionality
document.querySelectorAll('.wishlist-icon').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const productCard = btn.closest('.product__card');
    const product = getProductInfo(productCard);
    
    const existingIndex = wishlist.findIndex(item => item.id === product.id);
    
    if (existingIndex > -1) {
      // Remove from wishlist
      wishlist.splice(existingIndex, 1);
      btn.classList.remove('active');
      
      const notification = document.createElement('div');
      notification.className = 'cart-notification';
      notification.style.backgroundColor = '#ff4757';
      notification.innerHTML = `<i class="ri-heart-line"></i> Removed from wishlist`;
      document.body.appendChild(notification);
      setTimeout(() => notification.remove(), 2000);
    } else {
      // Add to wishlist
      wishlist.push(product);
      btn.classList.add('active');
      
      const notification = document.createElement('div');
      notification.className = 'cart-notification';
      notification.style.backgroundColor = '#ff4757';
      notification.innerHTML = `<i class="ri-heart-fill"></i> Added to wishlist!`;
      document.body.appendChild(notification);
      setTimeout(() => notification.remove(), 2000);
    }
    
    saveData();
    if (document.getElementById('wishlist-modal').style.display === 'block') {
      renderWishlist();
    }
  });
});

// Check and mark wishlist items on page load
function markWishlistItems() {
  document.querySelectorAll('.product__card').forEach(card => {
    const product = getProductInfo(card);
    const isInWishlist = wishlist.some(item => item.id === product.id);
    if (isInWishlist) {
      card.querySelector('.wishlist-icon').classList.add('active');
    }
  });
}

// Cart Modal
const cartModal = document.getElementById('cart-modal');
const cartBtn = document.getElementById('cart-btn');
const cartModalClose = document.getElementById('cart-modal-close');

cartBtn.addEventListener('click', () => {
  cartModal.style.display = 'block';
  renderCart();
});

cartModalClose.addEventListener('click', () => {
  cartModal.style.display = 'none';
});

function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    document.getElementById('cart-subtotal').textContent = '$0.00';
    document.getElementById('cart-tax').textContent = '$0.00';
    document.getElementById('cart-total').textContent = '$0.00';
    return;
  }
  
  cartItemsContainer.innerHTML = '';
  let subtotal = 0;
  
  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    
    const cartItem = document.createElement('div');
    cartItem.className = 'cart__item';
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart__item__image">
      <div class="cart__item__details">
        <div class="cart__item__name">${item.name}</div>
        <div class="cart__item__price">$${item.price.toFixed(2)}</div>
        <div class="cart__item__quantity">
          <button class="quantity-btn" data-index="${index}" data-action="decrease">-</button>
          <span class="quantity-value">${item.quantity}</span>
          <button class="quantity-btn" data-index="${index}" data-action="increase">+</button>
        </div>
      </div>
      <div style="text-align: right;">
        <div style="font-weight: 600; color: var(--primary-color); margin-bottom: 0.5rem;">$${itemTotal.toFixed(2)}</div>
        <button class="cart__item__remove" data-index="${index}">
          <i class="ri-delete-bin-line"></i>
        </button>
      </div>
    `;
    cartItemsContainer.appendChild(cartItem);
  });
  
  // Update totals
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  
  document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('cart-tax').textContent = `$${tax.toFixed(2)}`;
  document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
  
  // Add event listeners for quantity buttons
  document.querySelectorAll('.quantity-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      const action = e.currentTarget.dataset.action;
      
      if (action === 'increase') {
        cart[index].quantity++;
      } else if (action === 'decrease') {
        if (cart[index].quantity > 1) {
          cart[index].quantity--;
        } else {
          cart.splice(index, 1);
        }
      }
      
      saveData();
      renderCart();
    });
  });
  
  // Add event listeners for remove buttons
  document.querySelectorAll('.cart__item__remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      cart.splice(index, 1);
      saveData();
      renderCart();
    });
  });
}

// Clear Cart
document.getElementById('clear-cart-btn').addEventListener('click', () => {
  if (confirm('Are you sure you want to clear your cart?')) {
    cart = [];
    saveData();
    renderCart();
  }
});

// Checkout
document.getElementById('checkout-btn').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  
  const total = document.getElementById('cart-total').textContent;
  alert(`Thank you for your order! Total: ${total}\n\nThis is a demo. No actual payment will be processed.`);
  cart = [];
  saveData();
  renderCart();
});

// Wishlist Modal
const wishlistModal = document.getElementById('wishlist-modal');
const wishlistBtn = document.getElementById('wishlist-btn');
const wishlistModalClose = document.getElementById('wishlist-modal-close');

wishlistBtn.addEventListener('click', () => {
  wishlistModal.style.display = 'block';
  renderWishlist();
});

wishlistModalClose.addEventListener('click', () => {
  wishlistModal.style.display = 'none';
});

function renderWishlist() {
  const wishlistItemsContainer = document.getElementById('wishlist-items');
  
  if (wishlist.length === 0) {
    wishlistItemsContainer.innerHTML = '<p class="empty-wishlist">Your wishlist is empty</p>';
    return;
  }
  
  wishlistItemsContainer.innerHTML = '';
  
  wishlist.forEach((item, index) => {
    const wishlistItem = document.createElement('div');
    wishlistItem.className = 'wishlist__item';
    wishlistItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="wishlist__item__image">
      <div class="wishlist__item__details">
        <div class="wishlist__item__name">${item.name}</div>
        <div class="wishlist__item__price">$${item.price.toFixed(2)}</div>
      </div>
      <button class="wishlist__item__add-to-cart" data-index="${index}">
        <i class="ri-shopping-cart-line"></i> Add to Cart
      </button>
      <button class="wishlist__item__remove" data-index="${index}">
        <i class="ri-close-line"></i>
      </button>
    `;
    wishlistItemsContainer.appendChild(wishlistItem);
  });
  
  // Add to cart from wishlist
  document.querySelectorAll('.wishlist__item__add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      const item = wishlist[index];
      
      const existingItem = cart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({ ...item, quantity: 1 });
      }
      
      saveData();
      
      const notification = document.createElement('div');
      notification.className = 'cart-notification';
      notification.innerHTML = `<i class="ri-checkbox-circle-fill"></i> ${item.name} added to cart!`;
      document.body.appendChild(notification);
      setTimeout(() => notification.remove(), 2000);
    });
  });
  
  // Remove from wishlist
  document.querySelectorAll('.wishlist__item__remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      wishlist.splice(index, 1);
      saveData();
      renderWishlist();
      markWishlistItems();
    });
  });
}

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Close modals on outside click
window.addEventListener('click', (e) => {
  if (e.target === cartModal) {
    cartModal.style.display = 'none';
  }
  if (e.target === wishlistModal) {
    wishlistModal.style.display = 'none';
  }
});

// Initialize
updateBadges();
markWishlistItems();


