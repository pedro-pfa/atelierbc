(function () {
  const C = window.CONFIG;
  const pages = [
    ["index.html", "Início"],
    ["produtos.html", "Produtos"],
    ["sobre.html", "Sobre"],
    ["contacto.html", "Contacto"]
  ];
  const atual = location.pathname.split("/").pop() || "index.html";

  // Ícones reais em SVG inline
  const ICONS = {
    wa: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
    fb: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>`,
    ig: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 11h-4v-2h2V7h2v6z"/></svg>`
  };

  // Fallback para imagens do carrossel do hero
  function buildHeroFallback(title) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#1a1a1a'/>
          <stop offset='60%' stop-color='#2b1a08'/>
          <stop offset='100%' stop-color='#4a2808'/>
        </linearGradient>
        <radialGradient id='glow' cx='75%' cy='25%' r='60%'>
          <stop offset='0%' stop-color='#F58220' stop-opacity='0.45'/>
          <stop offset='100%' stop-color='#F58220' stop-opacity='0'/>
        </radialGradient>
      </defs>
      <rect width='800' height='500' fill='url(#g)'/>
      <rect width='800' height='500' fill='url(#glow)'/>
      <circle cx='400' cy='235' r='120' fill='none' stroke='#C89B3C' stroke-opacity='0.35' stroke-width='2' stroke-dasharray='8 8'/>
      <text x='400' y='215' fill='#C89B3C' font-family='Montserrat, sans-serif' font-weight='700' font-size='15' letter-spacing='4' text-anchor='middle'>ATELIER BC</text>
      <text x='400' y='260' fill='#ffffff' font-family='Montserrat, sans-serif' font-weight='700' font-size='26' text-anchor='middle'>${title}</text>
      <text x='400' y='295' fill='#d8cfc2' font-family='Poppins, sans-serif' font-size='13' text-anchor='middle'>Peça em destaque · Feito à medida</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  // HEADER COM SLIDE DE 2 LOGOTIPOS
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `<div class="container">
      <a class="brand" href="index.html">
        <span class="brand-logo" id="brand-logo">
          <img class="logo-slide active" src="assets/logo.png" alt="Atelier BC"
               onerror="if(!this.dataset.try){this.dataset.try=1;this.src='assets/log.png';}else{this.style.display='none';}">
          <img class="logo-slide" src="assets/logo2.png" alt="BC by Bernardo Capoco"
               onerror="this.style.display='none';">
        </span>
        <span>${C.nome}</span>
      </a>
      <button class="menu-btn" aria-label="Abrir menu">☰</button>
      <nav class="nav">${pages.map(p => `<a href="${p[0]}" class="${p[0] === atual ? 'active' : ''}">${p[1]}</a>`).join("")}</nav>
    </div>`;
    header.querySelector(".menu-btn").onclick = () =>
      header.querySelector(".nav").classList.toggle("open");

    // Slide automático entre os logotipos disponíveis
    const logoSlides = Array.from(header.querySelectorAll(".brand-logo .logo-slide"))
      .filter(img => img.style.display !== "none");
    if (logoSlides.length > 1) {
      let li = 0;
      setInterval(() => {
        logoSlides[li].classList.remove("active");
        li = (li + 1) % logoSlides.length;
        logoSlides[li].classList.add("active");
      }, 3500);
    }
  }

  // FOOTER
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    const R = C.redes || {};
    footer.innerHTML = `<div class="container">
      <p><strong>${C.nomeCompleto}</strong></p>
      <p>${C.endereco} · ${C.telefoneFormatado} · ${C.email}</p>
      <p class="follow-title">Siga-nos</p>
      <div class="socials">
        <a class="wa" href="${R.whatsapp || '#'}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">${ICONS.wa}</a>
        <a class="fb" href="${R.facebook || '#'}" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">${ICONS.fb}</a>
        <a class="ig" href="${R.instagram || '#'}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">${ICONS.ig}</a>
      </div>
      <p>© ${new Date().getFullYear()} ${C.nomeCompleto}. Todos os direitos reservados.</p>
    </div>`;
  }

  // BOTÃO FLUTUANTE WHATSAPP
  const wa = document.createElement("a");
  wa.className = "wa-float";
  wa.href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre o " + C.nome)}`;
  wa.target = "_blank";
  wa.rel = "noopener";
  wa.innerHTML = ICONS.wa;
  wa.title = "WhatsApp";
  wa.setAttribute("aria-label", "WhatsApp");
  document.body.appendChild(wa);

  // TEXTOS DINÂMICOS
  document.querySelectorAll("[data-nome]").forEach(e => e.textContent = C.nome);
  document.querySelectorAll("[data-nome-completo]").forEach(e => e.textContent = C.nomeCompleto);
  document.querySelectorAll("[data-slogan]").forEach(e => e.textContent = C.slogan);
  document.querySelectorAll("[data-endereco]").forEach(e => e.textContent = C.endereco);
  document.querySelectorAll("[data-email]").forEach(e => e.textContent = C.email);
  document.querySelectorAll("[data-horario]").forEach(e => e.textContent = C.horario);
  document.querySelectorAll("[data-telefone]").forEach(e => e.textContent = C.telefoneFormatado);
  document.querySelectorAll("[data-whatsapp]").forEach(e => e.textContent = C.whatsappFormatado);

  // ÍCONES DE CONTACTO
  document.querySelectorAll("[data-icon]").forEach(el => {
    const tipo = el.dataset.icon;
    if (ICONS[tipo]) el.innerHTML = ICONS[tipo];
  });

  // FORMULÁRIO → WHATSAPP
  const form = document.getElementById("form-contacto");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(form);
      const assunto = f.get("assunto") || "Contacto";
      const msg = `Olá, sou ${f.get("nome")} (${f.get("telefone")}). Assunto: ${assunto}. ${f.get("mensagem")}`;
      window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    });
  }

  // CARROSSEL DO HERO (centrado, com setas, dots e fallback SVG)
  const slides = Array.from(document.querySelectorAll(".hero-card .slide"));
  const dotsWrap = document.getElementById("hero-dots");
  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");

  if (slides.length) {
    slides.forEach(img => {
      const applyFallback = () => {
        if (img.dataset.fb) return;
        img.dataset.fb = "1";
        img.src = buildHeroFallback(img.alt || "Atelier BC");
      };
      img.addEventListener("error", applyFallback);
      if (img.complete && img.naturalWidth === 0) applyFallback();
    });

    let idx = 0;

    if (dotsWrap) {
      dotsWrap.innerHTML = slides.map((_, i) =>
        `<button aria-label="Slide ${i + 1}" class="${i === 0 ? 'active' : ''}"></button>`
      ).join("");
    }
    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll("button")) : [];

    function goTo(n) {
      slides[idx].classList.remove("active");
      if (dots[idx]) dots[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
      if (dots[idx]) dots[idx].classList.add("active");
    }

    if (prevBtn) prevBtn.onclick = () => goTo(idx - 1);
    if (nextBtn) nextBtn.onclick = () => goTo(idx + 1);
    dots.forEach((d, i) => d.onclick = () => goTo(i));

    if (slides.length > 1) {
      setInterval(() => goTo(idx + 1), 4000);
    }
  }
})();