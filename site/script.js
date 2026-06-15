(() => {
   document.addEventListener("DOMContentLoaded", () => {
      const C = window.CONFIG || CONFIG;

      // === DOM ELEMENTS ===
      const el = {
         hamburger: document.querySelector(".hamburger"),
         navLinks: document.querySelector(".nav-links"),
         darkModeToggle: document.getElementById("darkModeToggle"),
         menuSections: document.querySelector(".menu-sections"),
         locationList: document.getElementById("location-list"),
         copyrightP: document.querySelector(".copyright"),
         stickyMobileCta: document.getElementById("stickyMobileCta"),
         galleryGrid: document.querySelector(".gallery-grid"),
         credGrid: document.querySelector(".credibility-grid"),
         aboutSection: document.querySelector("#about .about-content"),
      };

      if (!el.hamburger || !el.navLinks) return;

      // === APPLY COLORS (light mode only — dark mode handled by CSS) ===
      // Colors from config are applied to [data-theme="light"] via CSS variables in :root.
      // Do NOT set inline styles here as they override dark mode selectors.

      // === APPLY FONTS ===
      if (C.fonts) {
         document.documentElement.style.setProperty("--font-heading", `"${C.fonts.heading}", serif`);
         document.documentElement.style.setProperty("--font-body", `"${C.fonts.body}", sans-serif`);
         const fontLink = document.getElementById("google-fonts");
         if (fontLink && C.fonts.googleUrl) fontLink.href = C.fonts.googleUrl;
      }

      // === UTILITIES ===
      const closeNav = () => {
         el.navLinks?.classList.remove("nav-open");
         el.hamburger?.classList.remove("open");
         el.hamburger?.setAttribute("aria-expanded", "false");
      };

      const track = (event) => { if (typeof fathom !== "undefined") fathom.trackEvent(event); };

      // === NAVIGATION ===
      el.hamburger.addEventListener("click", () => {
         const isOpen = el.navLinks.classList.toggle("nav-open");
         el.hamburger.classList.toggle("open");
         el.hamburger.setAttribute("aria-expanded", isOpen);
      });

      document.querySelectorAll('a[href^="#"]').forEach((a) => {
         a.addEventListener("click", function (e) {
            e.preventDefault();
            const href = this.getAttribute("href");
            if (href === "#home") window.scrollTo({ top: 0, behavior: "smooth" });
            else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
            setTimeout(closeNav, 500);
         });
      });

      document.addEventListener("click", (e) => {
         if (!el.navLinks.contains(e.target) && !el.hamburger.contains(e.target)) closeNav();
      });
      document.addEventListener("keydown", (e) => {
         if (e.key === "Escape" && el.navLinks.classList.contains("nav-open")) { closeNav(); el.hamburger.focus(); }
      });

      // === THEME ===
      const setTheme = (t) => {
         document.documentElement.setAttribute("data-theme", t);
         const icon = el.darkModeToggle?.querySelector(".material-symbols-rounded");
         if (icon) icon.textContent = t === "dark" ? "light_mode" : "dark_mode";
      };
      const saved = localStorage.getItem("theme");
      setTheme(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
      el.darkModeToggle?.addEventListener("click", () => {
         const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
         setTheme(next);
         localStorage.setItem("theme", next);
         closeNav();
      });

      // === RENDER SERVICES ===
      if (el.menuSections && C.services) {
         const cat = document.createElement("div");
         cat.className = "menu-category";
         cat.innerHTML = "<h3>Services</h3>";
         const grid = document.createElement("div");
         grid.className = "category-items-grid";
         C.services.forEach((s) => {
            const card = document.createElement("div");
            card.className = "menu-item-text";
            card.innerHTML = `<h4>${s.title}</h4><p class="item-description">${s.description}</p><p class="item-meta"><strong>${s.price}</strong> · ${s.duration}</p>`;
            grid.appendChild(card);
         });
         cat.appendChild(grid);
         el.menuSections.appendChild(cat);
      }

      // === RENDER GALLERY ===
      if (el.galleryGrid && C.gallery) {
         el.galleryGrid.innerHTML = "";
         C.gallery.forEach((img) => {
            const spanClass = img.span === "tall" ? " gallery-item--tall" : img.span === "wide" ? " gallery-item--wide" : "";
            const div = document.createElement("div");
            div.className = `gallery-item${spanClass} parallax-img`;
            div.innerHTML = `<img src="${img.md}" srcset="${img.sm} 400w, ${img.md} 800w, ${img.full} 1200w" sizes="${img.span === 'wide' ? '(max-width:767px) 100vw, 66vw' : '(max-width:767px) 50vw, 33vw'}" alt="${img.alt}" loading="lazy" width="800" height="533" />`;
            el.galleryGrid.appendChild(div);
         });
      }

      // === RENDER CREDIBILITY ===
      if (el.credGrid && C.credibility) {
         el.credGrid.innerHTML = "";
         C.credibility.forEach((b) => {
            const tag = b.url ? "a" : "div";
            const node = document.createElement(tag);
            node.className = "cred-badge";
            if (b.url) { node.href = b.url; node.target = "_blank"; node.rel = "noopener noreferrer"; }
            node.innerHTML = `<i class="${b.icon}"></i><div><strong>${b.title}</strong><span>${b.subtitle}</span></div>`;
            el.credGrid.appendChild(node);
         });
      }

      // === RENDER ABOUT ===
      if (el.aboutSection && C.about) {
         el.aboutSection.innerHTML = "";
         C.about.forEach((p) => {
            const para = document.createElement("p");
            para.className = "text-narrow";
            para.innerHTML = p;
            el.aboutSection.appendChild(para);
         });
      }

      // === RENDER LOCATION ===
      if (el.locationList) {
         const loc = C.location;
         el.locationList.innerHTML = `
            <div class="location-item">
               <div class="location-header">
                  <h3>${C.brand.name}</h3>
                  <p>${loc.address}<br>${loc.city}, ${loc.state} ${loc.zip}</p>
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
                  <div id="map" style="height:350px;border-radius:8px;"></div>
               </div>
            </div>`;
         if (typeof L !== "undefined") {
            const map = L.map("map", { zoomControl: false }).setView([loc.lat, loc.lng], 15);
            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap contributors" }).addTo(map);
            const marker = L.marker([loc.lat, loc.lng]).addTo(map);
            marker.bindPopup(`<b>${C.brand.name}</b><br>${loc.address}<br><a href="${loc.googleMapsUrl}" target="_blank" rel="noopener noreferrer">Get Directions</a>`);
            marker.on("click", () => window.open(loc.googleMapsUrl, "_blank"));
         }
      }

      // === COPYRIGHT ===
      if (el.copyrightP) el.copyrightP.textContent = `© ${new Date().getFullYear()} ${C.brand.name}. All rights reserved.`;

      // Scroll spy (after content renders so sections have height)
      const scrollSections = document.querySelectorAll("section[id], header[id]");
      const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
      const scrollObserver = new IntersectionObserver((entries) => {
         entries.forEach(entry => {
            if (entry.isIntersecting) {
               navAnchors.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
            }
         });
      }, { threshold: 0.15, rootMargin: "-80px 0px -50% 0px" });
      scrollSections.forEach(s => scrollObserver.observe(s));

      // === SCROLL EFFECTS ===
      // Parallax
      const parallaxItems = document.querySelectorAll(".parallax-img");
      if (parallaxItems.length) {
         let ticking = false;
         window.addEventListener("scroll", () => {
            if (!ticking) {
               requestAnimationFrame(() => {
                  parallaxItems.forEach((item) => {
                     const rect = item.getBoundingClientRect();
                     if (rect.top < window.innerHeight && rect.bottom > 0) {
                        const offset = (rect.top - window.innerHeight / 2) * 0.08;
                        item.querySelector("img").style.transform = `translateY(${offset}px) scale(1.05)`;
                     }
                  });
                  ticking = false;
               });
               ticking = true;
            }
         });
      }

      // Sticky mobile CTA
      if (el.stickyMobileCta) {
         const hero = document.querySelector(".hero");
         new IntersectionObserver(([entry]) => {
            el.stickyMobileCta.classList.toggle("visible", !entry.isIntersecting);
         }, { threshold: 0 }).observe(hero);
      }
   });
})();
