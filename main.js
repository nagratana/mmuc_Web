/**
 * Main JavaScript File for Manjra Mahila Urban Co-operative Bank
 * Controls header, footer, multi-level dropdowns, slider, and back-to-top button.
 */

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  initHeroSlider();
  initBackToTop();
});

function renderHeader() {
  const headerElem = document.getElementById('app-header');
  if (!headerElem) return;

  const info = SITE_CONTENT.siteInfo;
  const navItems = SITE_CONTENT.nav;
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  let navHTML = navItems.map(item => {
    const isActive = (item.link === currentPath) || (item.children && item.children.some(c => c.link === currentPath || (c.children && c.children.some(sc => sc.link === currentPath))));
    const activeClass = isActive ? 'active' : '';

    if (item.children && item.children.length > 0) {
      const childLinks = item.children.map(child => {
        if (child.children && child.children.length > 0) {
          const subChildLinks = child.children.map(sc => `
            <a href="${sc.link}" class="dropdown-item">${sc.title}</a>
          `).join('');

          return `
            <div class="dropdown-subparent">
              <a href="${child.link}" class="dropdown-item">
                <span>${child.title}</span>
                <i class="fas fa-chevron-right text-[10px] ml-2 text-slate-400"></i>
              </a>
              <div class="sub-dropdown-menu">
                ${subChildLinks}
              </div>
            </div>
          `;
        } else {
          return `<a href="${child.link}" class="dropdown-item">${child.title}</a>`;
        }
      }).join('');

      return `
        <div class="relative dropdown-parent">
          <a href="${item.link}" class="nav-link ${activeClass}">
            ${item.title} <i class="fas fa-chevron-down text-xs ml-1 opacity-80"></i>
          </a>
          <div class="dropdown-menu">
            ${childLinks}
          </div>
        </div>
      `;
    } else {
      return `<a href="${item.link}" class="nav-link ${activeClass}">${item.title}</a>`;
    }
  }).join('');

  headerElem.innerHTML = `
    <!-- Top Black Bar -->
    <div class="header-top-bar">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs md:text-sm gap-2">
        <div>${info.workingHours}</div>
        <div>${info.phone}</div>
        <div>${info.email}</div>
      </div>
    </div>

    <!-- Main Yellow Header -->
    <header class="header-main-nav border-b border-yellow-400">
      <div class="max-w-7xl mx-auto px-4 flex justify-between items-center min-h-[85px]">
        <a href="index.html" class="flex items-center">
          <img src="${info.logo}" alt="${info.title}" class="h-16 md:h-20 object-contain">
        </a>

        <nav class="hidden lg:flex items-center gap-2">
          ${navHTML}
        </nav>

        <button id="mobile-menu-btn" class="lg:hidden text-2xl text-white p-2 focus:outline-none">
          <i class="fas fa-bars"></i>
        </button>
      </div>

      <div id="mobile-drawer" class="hidden lg:hidden bg-yellow-600 px-4 py-4 space-y-2 border-t border-yellow-500">
        ${navItems.map(item => {
          if (item.children) {
            return `
              <div class="py-1">
                <div class="font-bold text-white text-sm px-2">${item.title}</div>
                <div class="pl-4 space-y-1 mt-1">
                  ${item.children.map(c => {
                    if (c.children) {
                      return `
                        <div class="py-1">
                          <div class="font-semibold text-yellow-200 text-xs">${c.title}</div>
                          <div class="pl-2 space-y-1 mt-0.5">
                            ${c.children.map(sc => `<a href="${sc.link}" class="block text-xs text-yellow-100 py-0.5">${sc.title}</a>`).join('')}
                          </div>
                        </div>
                      `;
                    }
                    return `<a href="${c.link}" class="block text-sm text-yellow-100 hover:text-white py-1">${c.title}</a>`;
                  }).join('')}
                </div>
              </div>
            `;
          }
          return `<a href="${item.link}" class="block text-sm font-bold text-white py-2 px-2 hover:bg-yellow-700 rounded">${item.title}</a>`;
        }).join('')}
      </div>
    </header>
  `;

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });
  }
}

function initHeroSlider() {
  const sliderElem = document.getElementById('hero-slider');
  if (!sliderElem) return;

  const slides = SITE_CONTENT.heroSlides;
  let currentIdx = 0;

  sliderElem.innerHTML = `
    <div class="hero-banner-container">
      ${slides.map((slide, idx) => `
        <div class="hero-slide ${idx === 0 ? 'active' : ''}">
          <img src="${slide.image}" alt="${slide.title}" class="hero-banner-img">
        </div>
      `).join('')}
      <button id="slider-prev" class="slider-nav-arrow left" aria-label="Previous Slide">&lt;</button>
      <button id="slider-next" class="slider-nav-arrow right" aria-label="Next Slide">&gt;</button>
    </div>
  `;

  const slideElems = sliderElem.querySelectorAll('.hero-slide');

  function gotoSlide(n) {
    slideElems[currentIdx].classList.remove('active');
    currentIdx = (n + slides.length) % slides.length;
    slideElems[currentIdx].classList.add('active');
  }

  document.getElementById('slider-prev')?.addEventListener('click', () => gotoSlide(currentIdx - 1));
  document.getElementById('slider-next')?.addEventListener('click', () => gotoSlide(currentIdx + 1));

  setInterval(() => {
    gotoSlide(currentIdx + 1);
  }, 5000);
}

function renderFooter() {
  const footerElem = document.getElementById('app-footer');
  if (!footerElem) return;

  const info = SITE_CONTENT.siteInfo;

  footerElem.innerHTML = `
    <footer class="yellow-footer">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <img src="${info.logo}" alt="${info.title}" class="h-16 object-contain mb-6">
          <p class="text-sm font-semibold mb-3 leading-relaxed text-black">
            Manjra Mahila Urban Co-<br>
            Operative Bank Ltd,<br>
            Beldale Complex,K.E.B.<br>
            Road,Bidar – 585401<br>
            (Karnataka).
          </p>
          <p class="text-sm font-semibold mb-1 text-black">ph: 08482-228961/463875</p>
          <p class="text-sm font-semibold mb-1 text-black">Email:manager@mmucbank.in</p>
          <p class="text-sm font-semibold text-black">manager@mmucbank.in</p>
        </div>

        <div>
          <h3 class="text-xl font-extrabold mb-5 font-heading text-black">Banking Details</h3>
          <ul class="space-y-2 text-sm text-black">
            <li class="font-bold text-base">Bank's IFSC Code</li>
            <li class="mb-4 font-medium">${info.ifsc}</li>
            <li class="font-bold text-base">RBI License No.</li>
            <li class="font-medium">${info.rbiLicense}</li>
          </ul>
        </div>

        <div>
          <h3 class="text-xl font-extrabold mb-5 font-heading text-black">Services</h3>
          <ul class="space-y-3 text-sm font-semibold text-black">
            <li><a href="pigmy-collection.html" class="hover:underline">Pigmy Collection</a></li>
            <li><a href="e-stamping.html" class="hover:underline">E-Stamping</a></li>
            <li><a href="cts.html" class="hover:underline">CTS</a></li>
            <li><a href="neft-rtgc.html" class="hover:underline">NEFT/RTGC</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-xl font-extrabold mb-5 font-heading text-black">Social Media</h3>
          <a href="https://facebook.com" target="_blank" class="inline-flex items-center gap-2 text-sm font-bold text-black mb-5 hover:underline">
            <i class="fab fa-facebook-square text-lg text-blue-900"></i> Like Us On Facebook
          </a>
          <div class="bg-white p-2 rounded shadow-md inline-block">
            <img src="${info.dicgcImage}" alt="DICGC Website QR Code" class="h-32 object-contain">
          </div>
        </div>
      </div>

      <!-- White Arrow Triangle Notch in Footer Bottom -->
      <div class="mt-12 flex justify-center">
        <div class="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[14px] border-b-white"></div>
      </div>
    </footer>

    <button id="back-to-top" class="back-to-top-btn" aria-label="Back to top">
      <i class="fas fa-chevron-up"></i>
    </button>
  `;
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initGalleryModal() {
  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('modal-main-img');
  const container = document.getElementById('modal-img-container');
  const closeBtn = document.getElementById('modal-close');
  const zoomInBtn = document.getElementById('zoom-in');
  const zoomOutBtn = document.getElementById('zoom-out');
  const zoomResetBtn = document.getElementById('zoom-reset');
  const zoomLevelText = document.getElementById('zoom-level');
  if (!modal || !modalImg) return;

  const galleryItems = document.querySelectorAll('.gallery-item');
  const thumbs = document.querySelectorAll('.modal-thumb');

  let currentScale = 1;
  let translateX = 0;
  let translateY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;

  function updateTransform(smooth = false) {
    if (smooth) {
      modalImg.style.transition = 'transform 0.2s ease-out';
    } else {
      modalImg.style.transition = 'none';
    }
    modalImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${currentScale})`;
    if (zoomLevelText) {
      zoomLevelText.textContent = `${Math.round(currentScale * 100)}%`;
    }
    if (currentScale > 1) {
      modalImg.style.cursor = isDragging ? 'grabbing' : 'grab';
    } else {
      modalImg.style.cursor = 'default';
    }
  }

  function resetZoom() {
    currentScale = 1;
    translateX = 0;
    translateY = 0;
    updateTransform(true);
  }

  function openModal(imgSrc) {
    modalImg.src = imgSrc;
    resetZoom();
    modal.classList.remove('hidden');
    thumbs.forEach(t => {
      if (t.getAttribute('data-img') === imgSrc) {
        t.classList.add('border-yellow-400');
      } else {
        t.classList.remove('border-yellow-400');
      }
    });
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.getAttribute('data-img');
      if (imgSrc) openModal(imgSrc);
    });
  });

  thumbs.forEach(t => {
    t.addEventListener('click', (e) => {
      e.stopPropagation();
      const imgSrc = t.getAttribute('data-img');
      if (imgSrc) openModal(imgSrc);
    });
  });

  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentScale = Math.min(currentScale + 0.3, 4);
      updateTransform(true);
    });
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentScale = Math.max(currentScale - 0.3, 0.5);
      if (currentScale <= 1) {
        translateX = 0;
        translateY = 0;
      }
      updateTransform(true);
    });
  }

  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetZoom();
    });
  }

  // Wheel zoom
  const zoomTarget = container || modalImg;
  zoomTarget.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    const newScale = Math.min(Math.max(0.5, currentScale + delta), 4);
    if (newScale <= 1) {
      translateX = 0;
      translateY = 0;
    }
    currentScale = newScale;
    updateTransform(false);
  }, { passive: false });

  // Dragging / Panning
  modalImg.addEventListener('mousedown', (e) => {
    if (currentScale <= 1) return;
    e.preventDefault();
    isDragging = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
    modalImg.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    translateX = e.clientX - startX;
    translateY = e.clientY - startY;
    updateTransform(false);
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      modalImg.style.cursor = currentScale > 1 ? 'grab' : 'default';
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      resetZoom();
      modal.classList.add('hidden');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target === container) {
      resetZoom();
      modal.classList.add('hidden');
    }
  });

  // Keyboard navigation & zoom controls
  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      resetZoom();
      modal.classList.add('hidden');
    } else if (e.key === '+' || e.key === '=') {
      currentScale = Math.min(currentScale + 0.3, 4);
      updateTransform(true);
    } else if (e.key === '-') {
      currentScale = Math.max(currentScale - 0.3, 0.5);
      if (currentScale <= 1) { translateX = 0; translateY = 0; }
      updateTransform(true);
    } else if (e.key === '0') {
      resetZoom();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  initHeroSlider();
  initBackToTop();
  initGalleryModal();
});

