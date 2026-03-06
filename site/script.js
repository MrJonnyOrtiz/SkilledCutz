(() => {
   document.addEventListener("DOMContentLoaded", () => {
      // === DOM ELEMENTS ===
      const elements = {
         hamburger: document.querySelector(".hamburger"),
         navLinks: document.querySelector(".nav-links"),
         navLogoLink: document.querySelector(".nav-logo-link"),
         darkModeToggle: document.getElementById("darkModeToggle"),
         menuSections: document.querySelector(".menu-sections"),
         menuTemplate: document.getElementById("menu-template"),
         locationList: document.getElementById("location-list"),
         copyrightP: document.querySelector(".copyright"),
      };

      if (!elements.hamburger || !elements.navLinks) return;

      // === DATA ===
      const data = {
         menuData: [
            {
               category: "Services",
               items: [
                  {
                     title: "Haircut",
                     description:
                        "Professional haircut tailored to your style.",
                     footer: "20 mins",
                  },
                  {
                     title: "Shape up",
                     description:
                        "Clean edge-up and line work for a sharp look.",
                     footer: "20 mins",
                  },
                  {
                     title: "Shave",
                     description:
                        "Classic hot towel shave for a smooth finish.",
                     footer: "20 mins",
                  },
                  {
                     title: "Haircut & beard trim",
                     description:
                        "Complete grooming package - haircut plus beard styling.",
                     footer: "40 mins",
                  },
                  {
                     title: "Buzz cut",
                     description:
                        "Clean, even buzz cut to your preferred length.",
                     footer: "20 mins",
                  },
                  {
                     title: "Beard trim",
                     description: "Precision beard shaping and trimming.",
                     footer: "20 mins",
                  },
               ],
            },
         ],

         locationData: {
            name: "Skilled Cutz Barbers",
            address: "37 7th Ave",
            city: "New York, New York 10011",
            lat: 40.7376696,
            lng: -74.0001045,
            phone: "(212) 981-9200",
            email: "skilledcutzbarbers@gmail.com",
            googleMapsUrl:
               "https://www.google.com/maps/dir/?api=1&destination=40.7376696,-74.0001045",
            hours: [
               { day: "Monday", open: "8:40 am", close: "7:00 pm" },
               { day: "Tuesday", open: "8:40 am", close: "7:00 pm" },
               { day: "Wednesday", open: "8:40 am", close: "7:00 pm" },
               { day: "Thursday", open: "8:40 am", close: "7:00 pm" },
               { day: "Friday", open: "8:40 am", close: "7:00 pm" },
               { day: "Saturday", open: "8:40 am", close: "6:00 pm" },
               { day: "Sunday", open: "9:40 am", close: "6:00 pm" },
            ],
         },
      };

      // === UTILITIES ===
      const utils = {
         trapFocus(container) {
            const focusableSelectors = [
               "a[href]",
               "area[href]",
               "select:not([disabled])",
               "textarea:not([disabled])",
               "button:not([disabled])",
               "iframe",
               "object",
               "embed",
               "input:not([disabled])",
               '[tabindex]:not([tabindex="-1"])',
               "[contenteditable]",
            ];
            const focusableElements = container.querySelectorAll(
               focusableSelectors.join(","),
            );
            if (!container || focusableElements.length === 0) return;

            const firstFocusable = focusableElements[0];
            const lastFocusable =
               focusableElements[focusableElements.length - 1];

            if (!container.hasAttribute("data-focus-trap")) {
               container.setAttribute("data-focus-trap", "true");
               container.addEventListener("keydown", (e) => {
                  if (e.key !== "Tab") return;
                  if (e.shiftKey) {
                     if (document.activeElement === firstFocusable) {
                        e.preventDefault();
                        lastFocusable.focus();
                     }
                  } else {
                     if (document.activeElement === lastFocusable) {
                        e.preventDefault();
                        firstFocusable.focus();
                     }
                  }
               });
            }
         },

         closeNav() {
            if (elements.navLinks)
               elements.navLinks.classList.remove("nav-open");
            if (elements.hamburger) {
               elements.hamburger.classList.remove("open");
               elements.hamburger.setAttribute("aria-expanded", false);
            }
         },

         getHolidayMessage() {
            const now = new Date();
            const month = now.getMonth() + 1;
            const day = now.getDate();
            if ((month === 11 && day >= 22) || (month === 12 && day <= 1))
               return "Happy Thanksgiving! 🦃";
            if (month === 12 && day >= 20) return "Happy Holidays! 🎄";
            if (month === 1 && day <= 2) return "Happy New Year! 🎊";
            return "We're taking a break! 🌴";
         },

         setCopyrightYear() {
            if (elements.copyrightP) {
               elements.copyrightP.textContent = `© ${new Date().getFullYear()} Skilled Cutz Barbers. All rights reserved.`;
            }
         },
      };

      // === MODULES ===
      const navigation = {
         init() {
            this.setupEventListeners();
            this.setupScrollSpy();
         },

         setupScrollSpy() {
            const sections = document.querySelectorAll('section[id], header[id]');
            const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

            const observer = new IntersectionObserver((entries) => {
               entries.forEach(entry => {
                  if (entry.isIntersecting) {
                     navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${entry.target.id}`) {
                           link.classList.add('active');
                        }
                     });
                  }
               });
            }, { threshold: 0.2, rootMargin: '-80px 0px -60% 0px' });

            sections.forEach(section => observer.observe(section));
         },

         setupEventListeners() {
            elements.hamburger.addEventListener("click", () => {
               const isOpen = elements.navLinks.classList.toggle("nav-open");
               elements.hamburger.classList.toggle("open");
               elements.hamburger.setAttribute("aria-expanded", isOpen);

               if (isOpen && window.innerWidth < 768) {
                  setTimeout(() => {
                     utils.trapFocus(elements.navLinks);
                     elements.navLinks.querySelector("a")?.focus();
                  }, 10);
               }
            });

            document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
               anchor.addEventListener("click", function (e) {
                  e.preventDefault();
                  const href = this.getAttribute("href");
                  if (href === "#home") {
                     window.scrollTo({ top: 0, behavior: "smooth" });
                     setTimeout(utils.closeNav, 500);
                     return;
                  }
                  const target = document.querySelector(href);
                  if (target) {
                     target.scrollIntoView({ behavior: "smooth" });
                     setTimeout(utils.closeNav, 500);
                  }
               });
            });

            document.addEventListener("click", (e) => {
               const isClickInside =
                  (elements.navLinks && elements.navLinks.contains(e.target)) ||
                  (elements.hamburger &&
                     elements.hamburger.contains(e.target)) ||
                  (elements.navLogoLink &&
                     elements.navLogoLink.contains(e.target));
               if (!isClickInside) utils.closeNav();
            });

            document.addEventListener("keydown", (e) => {
               if (
                  e.key === "Escape" &&
                  elements.navLinks.classList.contains("nav-open")
               ) {
                  utils.closeNav();
                  elements.hamburger.focus();
               }
            });
         },
      };

      const theme = {
         init() {
            const savedTheme = localStorage.getItem("theme");
            const systemPrefersDark = window.matchMedia(
               "(prefers-color-scheme: dark)",
            ).matches;
            const theme = savedTheme || (systemPrefersDark ? "dark" : "light");
            this.setTheme(theme);

            elements.darkModeToggle?.addEventListener("click", () => {
               const currentTheme =
                  document.documentElement.getAttribute("data-theme");
               const newTheme = currentTheme === "dark" ? "light" : "dark";
               this.setTheme(newTheme);
               localStorage.setItem("theme", newTheme);
               utils.closeNav();
            });
         },

         setTheme(theme) {
            document.documentElement.setAttribute("data-theme", theme);
            this.updateThemeIcon(theme === "dark");
         },

         updateThemeIcon(isDark) {
            if (!elements.darkModeToggle) return;
            const icon = elements.darkModeToggle.querySelector(
               ".material-symbols-rounded",
            );
            if (icon) icon.textContent = isDark ? "light_mode" : "dark_mode";
         },
      };

      const menu = {
         render() {
            if (!elements.menuSections || !elements.menuTemplate) return;
            elements.menuSections.innerHTML = "";

            data.menuData.forEach((categoryData) => {
               const categoryDiv = document.createElement("div");
               categoryDiv.className = "menu-category";

               const categoryTitle = document.createElement("h3");
               categoryTitle.textContent = categoryData.category;
               categoryDiv.appendChild(categoryTitle);

               const itemsGrid = document.createElement("div");
               itemsGrid.className = "category-items-grid";

               categoryData.items.forEach((item) => {
                  if (item.image) {
                     const clone =
                        elements.menuTemplate.content.cloneNode(true);
                     const img = clone.querySelector("img");
                     const title = clone.querySelector("h3");
                     const description = clone.querySelector("p");
                     const footer = clone.querySelector(".card-footer");

                     if (img) img.src = item.image;
                     if (img) img.alt = item.alt || item.title;
                     if (title) title.textContent = item.title;
                     if (description)
                        description.textContent = item.description;
                     if (footer) footer.textContent = item.footer || "";

                     if (item.photoCredit) {
                        const creditP = document.createElement("p");
                        creditP.className = "photo-credit";
                        creditP.textContent = "Photo by ";
                        const link = document.createElement("a");
                        link.href = item.photoCredit.photographerUrl || "#";
                        link.target = "_blank";
                        link.rel = "noopener noreferrer";
                        link.setAttribute(
                           "aria-label",
                           `Photo credit: ${item.photoCredit.photographer} on Unsplash`,
                        );
                        link.textContent = item.photoCredit.photographer;
                        creditP.appendChild(link);
                        clone.querySelector("p").after(creditP);
                     }

                     itemsGrid.appendChild(clone);
                  } else {
                     const textItemDiv = document.createElement("div");
                     textItemDiv.className = "menu-item-text";

                     const titleSpan = document.createElement("h4");
                     titleSpan.textContent = item.title;
                     textItemDiv.appendChild(titleSpan);

                     if (item.description) {
                        const descriptionP = document.createElement("p");
                        descriptionP.className = "item-description";
                        descriptionP.textContent = item.description;
                        textItemDiv.appendChild(descriptionP);
                     }

                     itemsGrid.appendChild(textItemDiv);
                  }
               });
               categoryDiv.appendChild(itemsGrid);
               elements.menuSections.appendChild(categoryDiv);
            });
         },
      };

      const location = {
         render() {
            if (!elements.locationList) return;
            elements.locationList.innerHTML = "";

            const loc = data.locationData;
            const locationDiv = document.createElement("div");
            locationDiv.className = "location-item";

            locationDiv.innerHTML = `
               <div class="location-header">
                  <h3>${loc.name}</h3>
                  <p>${loc.address}<br>${loc.city}</p>
               </div>
               <div class="location-content">
                  <div class="location-details">
                     <p><a href="tel:${loc.phone.replace(/\D/g, "")}">${loc.phone}</a></p>
                     <p><a href="mailto:${loc.email}">${loc.email}</a></p>
                     <p><a href="${loc.googleMapsUrl}" target="_blank" rel="noopener noreferrer">Get directions</a></p>
                     <h4>Hours</h4>
                     <div class="hours-list">
                        ${loc.hours.map((h) => `<p><strong>${h.day}:</strong> ${h.open} - ${h.close}</p>`).join("")}
                     </div>
                  </div>
                  <div id="map" style="height: 350px; border-radius: 8px;"></div>
               </div>
            `;

            elements.locationList.appendChild(locationDiv);

            // Initialize Leaflet map
            const mapElement = document.getElementById('map');
            if (mapElement && typeof L !== 'undefined') {
               const map = L.map('map', { zoomControl: false }).setView([loc.lat, loc.lng], 15);
               
               L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                  attribution: '© OpenStreetMap contributors'
               }).addTo(map);

               const marker = L.marker([loc.lat, loc.lng]).addTo(map);
               marker.bindPopup(`<b>${loc.name}</b><br>${loc.address}<br><a href="${loc.googleMapsUrl}" target="_blank" rel="noopener noreferrer">Get Directions</a>`);
               
               marker.on('click', () => {
                  window.open(loc.googleMapsUrl, '_blank');
               });
            }
         },
      };

      // === INITIALIZATION ===
      const init = () => {
         utils.setCopyrightYear();
         theme.init();
         navigation.init();
         menu.render();
         location.render();
      };

      init();
   });
})();
