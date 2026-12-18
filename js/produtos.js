(function () {
  const C = window.CONFIG;
  const grid = document.getElementById("produtos-grid");
  if (!grid) return;

  const limite = parseInt(grid.dataset.limite || "0", 10);
  const filtros = document.getElementById("filtros");
  const kz = n => n.toLocaleString("pt-AO") + " " + C.moeda;

  // Ícone WhatsApp real em SVG inline
  const ICON_WA = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

  // Lista de produtos integrada
  const PRODUTOS = [
   
  {
    id: 1,
    nome: "Farda Hospitalar (Verde)",
    categoria: "Uniformes",
    preco: 12000,
    imagem: "assets/imagem9.jpg",
    descricao: "Farda hospitalar em tecido leve, corte V, com bolsos frontais. Personalizável com logotipo."
  },
  {
    id: 2,
    nome: "Farda Hospitalar (Azul)",
    categoria: "Uniformes",
    preco: 12000,
    imagem: "assets/imagem8.jpg",
    descricao: "Farda hospitalar azul com detalhe branco no decote, ideal para clínicas e hospitais."
  },
  {
    id: 3,
    nome: "Vestido de Festa/Gala Lilás",
    categoria: "Vestidos",
    preco: 45000,
    imagem: "assets/imagem1.jpg",
    descricao: "Vestido de gala em tule lilás com brilho, corpete bordado e saia rodada. Feito à medida."
  },
  {
    id: 4,
    nome: "Conjunto Social Masculino",
    categoria: "Moda Masculina",
    preco: 35000,
    imagem: "assets/imagem2.jpg",
    descricao: "Conjunto de camisa e calça em tom salmão, corte ajustado para eventos e cerimónias."
  },
  {
    id: 5,
    nome: "Conjunto Social Masculino",
    categoria: "Moda Masculina",
    preco: 55000,
    imagem: "assets/imagem3.jpg",
    descricao: "Fato preto com bordados dourados no peito e gola, botões metálicos. Elegância para ocasiões especiais."
  },
  {
    id: 6,
    nome: "Bata/Capa Personalizada",
    categoria: "Uniformes",
    preco: 20000,
    imagem: "assets/imagem10.jpg",
    descricao: "Bata ou capa preta com patches personalizados (logotipos, nomes, símbolos). Ideal para profissões e eventos."
  },
  {
    id: 11,
    nome: "Beca Personalizada",
    categoria: "Uniformes",
    preco: 20000,
    imagem: "assets/imagem4.jpg",
    descricao: "Beca preta com patches personalizados (logotipos, nomes, símbolos)."
  },
  {
    id: 7,
    nome: "Farda de Chef Personalizada",
    categoria: "Uniformes",
    preco: 18000,
    imagem: "assets/imagem5.jpg",
    descricao: "Dólmã de chef branco com detalhes vermelhos e logotipo bordado. Inclui personalização do nome."
  },
  {
    id: 8,
    nome: "Colete Refletor de Segurança",
    categoria: "Uniformes",
    preco: 8500,
    imagem: "assets/imagem6.jpg",
    descricao: "Colete refletor azul-escuro com faixas de alta visibilidade. Para obras, trânsito e segurança."
  },
  {
    id: 9,
    nome: "Farda Escolar",
    categoria: "Fardas Escolares",
    preco: 9000,
    imagem: "assets/imagem10.jpg",
    descricao: "Farda escolar completa, resistente e confortável. Personalizável com o emblema da escola."
  },
  {
    id: 10,
    nome: "Vestido de Noiva",
    categoria: "Vestidos de Noiva",
    preco: 120000,
    imagem: "assets/imagem1.jpg",
    descricao: "Vestido de noiva feito sob medida, com acabamentos de alta costura e provas incluídas."
  },
  {
    id: 11,
    nome: "Camisa Personalizada",
    categoria: "Camisas Personalizadas",
    preco: 15000,
    imagem: "assets/imagem3.jpg",
    descricao: "Camisa personalizada com tecido à escolha, bordado ou estampa. Para empresas, eventos ou uso pessoal."
  }

  ];

  function placeholderSvg(nome) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='#F58220'/><stop offset='100%' stop-color='#1A1A1A'/>
      </linearGradient></defs>
      <rect width='400' height='500' fill='url(%23g)'/>
      <text x='50%' y='48%' fill='#fff' font-family='Montserrat, sans-serif' font-weight='700' font-size='18'
        text-anchor='middle' dominant-baseline='middle'>Atelier BC</text>
      <text x='50%' y='55%' fill='#fde7cf' font-family='Poppins, sans-serif' font-size='13'
        text-anchor='middle' dominant-baseline='middle'>${nome}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + svg.replace(/#/g, "%23");
  }

  // Criar modal uma vez no body
  let modalOverlay = document.getElementById("product-modal-overlay");
  if (!modalOverlay) {
    modalOverlay = document.createElement("div");
    modalOverlay.id = "product-modal-overlay";
    modalOverlay.className = "product-modal-overlay";
    modalOverlay.setAttribute("role", "dialog");
    modalOverlay.setAttribute("aria-modal", "true");
    modalOverlay.innerHTML = `
      <div class="product-modal">
        <button class="modal-close" id="modal-close" aria-label="Fechar">×</button>
        <div class="product-modal-img">
          <img id="modal-img" src="" alt="">
        </div>
        <div class="product-modal-body">
          <span class="modal-cat" id="modal-cat"></span>
          <h2 id="modal-nome"></h2>
          <p class="modal-desc" id="modal-desc"></p>
          <span class="modal-price" id="modal-preco"></span>
          <ul class="modal-perks">
            <li>Feito à medida em Zango 4, Luanda</li>
            <li>Personalizável (medidas, nome ou logotipo)</li>
            <li>Encomenda e orçamento rápido via WhatsApp</li>
          </ul>
          <a class="btn btn-wa" id="modal-wa" target="_blank" rel="noopener">
            ${ICON_WA} Encomendar pelo WhatsApp
          </a>
        </div>
      </div>`;
    document.body.appendChild(modalOverlay);
  }

  const mImg = document.getElementById("modal-img");
  const mCat = document.getElementById("modal-cat");
  const mNome = document.getElementById("modal-nome");
  const mDesc = document.getElementById("modal-desc");
  const mPreco = document.getElementById("modal-preco");
  const mWa = document.getElementById("modal-wa");
  const mClose = document.getElementById("modal-close");

  function openModal(p) {
    const precoFmt = kz(p.preco);
    mCat.textContent = p.categoria;
    mNome.textContent = p.nome;
    mDesc.textContent = p.descricao;
    mPreco.textContent = precoFmt;
    mWa.href = C.buildWhatsAppLink(p.nome, precoFmt);

    mImg.alt = p.nome;
    mImg.onerror = function () {
      this.onerror = null;
      this.src = placeholderSvg(p.nome);
    };
    mImg.src = p.imagem;

    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  mClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", e => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modalOverlay.classList.contains("open")) closeModal();
  });

  function card(p) {
    const precoFmt = kz(p.preco);
    const waLink = C.buildWhatsAppLink(p.nome, precoFmt);

    return `<article class="card reveal" data-id="${p.id}">
      <div class="img-wrap">
        <img src="${p.imagem}" alt="${p.nome}" loading="lazy"
             onerror="this.onerror=null;this.src='${placeholderSvg(p.nome)}';">
      </div>
      <div class="body">
        <span class="cat">${p.categoria}</span>
        <h3>${p.nome}</h3>
        <p class="desc">${p.descricao}</p>
        <span class="price">${precoFmt}</span>
        <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink}">
          ${ICON_WA} Encomendar
        </a>
      </div>
    </article>`;
  }

  function render(lista) {
    grid.innerHTML = lista.map(card).join("");
    requestAnimationFrame(() => {
      grid.querySelectorAll(".reveal").forEach((el, i) => {
        setTimeout(() => el.classList.add("visible"), i * 70);
      });
    });
  }

  // Clique no card ou imagem abre detalhes (exceto no botão WhatsApp)
  grid.addEventListener("click", e => {
    if (e.target.closest(".btn-wa")) return;
    const cardEl = e.target.closest(".card");
    if (!cardEl) return;
    const produto = PRODUTOS.find(x => String(x.id) === String(cardEl.dataset.id));
    if (produto) openModal(produto);
  });

  // Renderização imediata (sem depender de fetch)
  if (limite) {
    render(PRODUTOS.slice(0, limite));
  } else {
    render(PRODUTOS);

    if (filtros) {
      const cats = ["Todos", ...new Set(PRODUTOS.map(p => p.categoria))];
      filtros.innerHTML = cats.map((c, i) =>
        `<button class="${i ? '' : 'active'}" data-c="${c}">${c}</button>`
      ).join("");

      filtros.onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        filtros.querySelectorAll("button").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        render(b.dataset.c === "Todos" ? PRODUTOS : PRODUTOS.filter(p => p.categoria === b.dataset.c));
      };
    }
  }
})();