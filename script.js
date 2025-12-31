let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const slidesContainer = document.querySelector(".slides");

function showSlide(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;
  currentSlide = index;
  slidesContainer.style.transform = `translateX(${currentSlide * 100}%)`;
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[currentSlide].classList.add("active");
}

setInterval(() => {
  showSlide(currentSlide + 1);
}, 4000);

dots.forEach((dot, idx) => {
  dot.addEventListener("click", () => showSlide(idx));
});

// Modal functionality for gallery images
function openModal(imageSrc, title, description) {
  // Try both modal IDs (for main page and gallery page)
  const modal = document.getElementById('imageModal') || document.getElementById('modal');
  const modalImg = document.getElementById('modalImage') || document.getElementById('modal-img');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const caption = document.getElementById('caption');
  
  if (modal && modalImg) {
    modal.style.display = 'block';
    modalImg.src = imageSrc;
    
    // For main page modal
    if (modalTitle && modalDescription) {
      modalTitle.textContent = title;
      modalDescription.textContent = description;
    }
    
    // For gallery page modal
    if (caption) {
      caption.textContent = title + ' - ' + description;
    }
    
    document.body.style.overflow = 'hidden';
    
    // Add zoom functionality to the modal image
    modalImg.onclick = function() {
      if (this.style.transform === 'scale(2)') {
        this.style.transform = 'scale(1)';
        this.style.cursor = 'zoom-in';
        this.style.overflow = 'visible';
      } else {
        this.style.transform = 'scale(2)';
        this.style.cursor = 'zoom-out';
        this.style.overflow = 'hidden';
      }
    };
  }
}

function closeModal() {
  const modal = document.getElementById('imageModal') || document.getElementById('modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
  }
}

// Add click event listeners to gallery images
document.addEventListener('DOMContentLoaded', function() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  galleryItems.forEach(item => {
    item.addEventListener('click', function() {
      const img = this.querySelector('.gallery-image');
      const title = this.querySelector('h3').textContent;
      const description = this.querySelector('p').textContent;
      
      openModal(img.src, title, description);
    });
  });
  
  // Close modal when clicking on close button or outside the image
  const modal = document.getElementById('imageModal') || document.getElementById('modal');
  const closeBtn = document.querySelector('.close');
  
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
});

// Shopping Cart functionality
let cart = [];
let cartTotal = 0;

function addToCart(name, price, image) {
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      name: name,
      price: price,
      image: image,
      quantity: 1
    });
  }
  
  updateCartDisplay();
  showCartNotification(name);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartDisplay();
}

function updateCartDisplay() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartCountElement = document.getElementById('cart-count');
  const cartTotalElement = document.getElementById('cart-total');
  
  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountElement.textContent = totalItems;
  
  // Update cart total
  cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotalElement.textContent = cartTotal;
  
  // Update cart items display
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart">العربة فارغة</p>';
  } else {
    cartItemsContainer.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>$${item.price} × ${item.quantity}</p>
          <button class="remove-btn" onclick="removeFromCart(${index})">حذف</button>
        </div>
      </div>
    `).join('');
  }
}

function toggleCart() {
  const cart = document.getElementById('shopping-cart');
  cart.classList.toggle('cart-open');
}

function showCartNotification(itemName) {
  // Create temporary notification
  const notification = document.createElement('div');
  notification.className = 'cart-notification';
  notification.textContent = `تم إضافة ${itemName} للعربة`;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

function proceedToCheckout() {
  if (cart.length === 0) {
    alert('العربة فارغة');
    return;
  }
  
  let orderDetails = 'طلب جديد من WHITE DREAM:\n\n';
  cart.forEach(item => {
    orderDetails += `${item.name} - $${item.price} × ${item.quantity}\n`;
  });
  orderDetails += `\nالمجموع: $${cartTotal}`;
  
  const whatsappMessage = encodeURIComponent(orderDetails);
  const whatsappURL = `https://wa.me/905522384605?text=${whatsappMessage}`;
  window.open(whatsappURL, '_blank');
}

// Appointment booking functionality
let selectedDressForAppointment = '';

function bookAppointment(dressName) {
  selectedDressForAppointment = dressName;
  document.getElementById('selected-dress').value = dressName;
  showAppointmentModal();
}

function showAppointmentModal() {
  document.getElementById('appointment-modal').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeAppointmentModal() {
  document.getElementById('appointment-modal').style.display = 'none';
  document.body.style.overflow = 'auto';
  document.getElementById('appointment-form').reset();
}

// Handle appointment form submission
document.addEventListener('DOMContentLoaded', function() {
  const appointmentForm = document.getElementById('appointment-form');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('customer-name').value;
      const phone = document.getElementById('customer-phone').value;
      const date = document.getElementById('appointment-date').value;
      const time = document.getElementById('appointment-time').value;
      const dress = document.getElementById('selected-dress').value;
      const notes = document.getElementById('appointment-notes').value;
      
      const appointmentDetails = `حجز موعد جديد - WHITE DREAM:
      
الاسم: ${name}
الهاتف: ${phone}
التاريخ: ${date}
الوقت: ${time}
الفستان المطلوب: ${dress || 'غير محدد'}
ملاحظات: ${notes || 'لا توجد'}`;
      
      const whatsappMessage = encodeURIComponent(appointmentDetails);
      const whatsappURL = `https://wa.me/905522384605?text=${whatsappMessage}`;
      
      window.open(whatsappURL, '_blank');
      closeAppointmentModal();
      
      alert('تم إرسال طلب الحجز! سنتواصل معك قريباً لتأكيد الموعد.');
    });
  }
});

// WhatsApp inquiry function
function openWhatsAppInquiry() {
  const inquiryMessage = `السلام عليكم 👋

أهلاً بكم في WHITE DREAM ✨

يمكنكم الاستفسار عن:
🔹 فساتين الزفاف والسهرة
🔹 الأسعار والعروض
🔹 حجز مواعيد للتجربة
🔹 خدمات التفصيل

نحن في خدمتكم 💖`;

  const whatsappURL = `https://wa.me/905522384605?text=${encodeURIComponent(inquiryMessage)}`;
  window.open(whatsappURL, '_blank');
}

// Add event listener to WhatsApp buttons
document.addEventListener('DOMContentLoaded', function() {
  const whatsappButtons = document.querySelectorAll('.whatsapp-float');
  whatsappButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      openWhatsAppInquiry();
    });
  });
});

