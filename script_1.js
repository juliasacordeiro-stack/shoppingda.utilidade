/* ================================================
   SHOPPING DA UTILIDADE – script.js
   Funcionalidades: Menu mobile, Produtos dinâmicos,
   Filtros, Scroll animations, Back-to-top, Header scroll
   ================================================ */

/* -------- DADOS DOS PRODUTOS -------- */
const produtos = [
  { id:1,  nome:"Kit Panelas Antiaderentes 5 Peças", cat:"Cozinha",     emoji:"🍳", preco:"89,90",  antigo:"149,90", badge:"40% OFF" },
  { id:2,  nome:"Organizador de Gaveta 6 Divisórias", cat:"Organização",emoji:"📦", preco:"24,90",  antigo:"39,90",  badge:"OFERTA" },
  { id:3,  nome:"Vaso Decorativo Cerâmica Branca",    cat:"Decoração",  emoji:"🪴", preco:"34,90",  antigo:null,     badge:"NOVO" },
  { id:4,  nome:"Kit Limpeza Profissional 8 Peças",   cat:"Limpeza",    emoji:"🧹", preco:"59,90",  antigo:"89,90",  badge:"33% OFF" },
  { id:5,  nome:"Caderno A5 Espiral 200 Folhas",      cat:"Papelaria",  emoji:"📓", preco:"18,90",  antigo:null,     badge:"NOVO" },
  { id:6,  nome:"Porta-Temperos Inox 6 Potes",        cat:"Cozinha",    emoji:"🧂", preco:"44,90",  antigo:"69,90",  badge:"35% OFF" },
  { id:7,  nome:"Cesta Organizadora Bambu M",         cat:"Organização",emoji:"🧺", preco:"29,90",  antigo:null,     badge:"NOVO" },
  { id:8,  nome:"Quadro Decorativo Família",           cat:"Decoração",  emoji:"🖼️", preco:"49,90",  antigo:"79,90",  badge:"37% OFF" },
  { id:9,  nome:"Rodo Mágico com Cabo Extensor",      cat:"Limpeza",    emoji:"🧽", preco:"32,90",  antigo:"49,90",  badge:"33% OFF" },
  { id:10, nome:"Caneta Gel 0.5mm 10 Cores",          cat:"Papelaria",  emoji:"✒️", preco:"14,90",  antigo:null,     badge:"NOVO" },
  { id:11, nome:"Forma de Silicone Redonda 30cm",     cat:"Cozinha",    emoji:"🥧", preco:"22,90",  antigo:"34,90",  badge:"33% OFF" },
  { id:12, nome:"Caixa Organizadora Tampa 40L",       cat:"Organização",emoji:"🗃️", preco:"49,90",  antigo:"79,90",  badge:"37% OFF" },
];

/* -------- RENDERIZAR PRODUTOS -------- */
function renderProdutos(filtro = "todos") {
  const grid = document.getElementById("prod-grid");
  if (!grid) return;

  const filtrados = filtro === "todos"
    ? produtos
    : produtos.filter(p => p.cat === filtro);

  // Fade out
  grid.style.opacity = "0";
  grid.style.transition = "opacity .25s ease";

  setTimeout(() => {
    grid.innerHTML = filtrados.map(p => {
      const badgeClass = p.badge === "NOVO" ? "prod-card__badge--new" : "";
      const precoAntigo = p.antigo
        ? `<span class="prod-card__price-old">R$ ${p.antigo}</span>`
        : "";

      return `
        <div class="prod-card reveal" data-cat="${p.cat}">
          <div class="prod-card__img">
            <span class="prod-card__badge ${badgeClass}">${p.badge}</span>
            ${p.emoji}
          </div>
          <div class="prod-card__body">
            <span class="prod-card__cat">${p.cat}</span>
            <h3 class="prod-card__name">${p.nome}</h3>
            <div class="prod-card__price">
              ${precoAntigo}
              <span class="prod-card__price-new">R$ ${p.preco}</span>
            </div>
            <a
              href="https://wa.me/5519999999999?text=Olá!%20Tenho%20interesse%20no%20produto:%20${encodeURIComponent(p.nome)}"
              class="prod-card__btn"
              target="_blank"
            >
              <i class="ri-whatsapp-line"></i> Comprar Agora
            </a>
          </div>
        </div>
      `;
    }).join("");

    // Fade in + trigger reveal
    grid.style.opacity = "1";
    observeReveal();
  }, 250);
}

/* -------- FILTROS DE PRODUTO -------- */
function initFiltros() {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProdutos(btn.dataset.filter);
    });
  });
}

/* -------- MENU MOBILE -------- */
function initMenu() {
  const hamburger = document.getElementById("hamburger");
  const nav       = document.getElementById("nav");

  if (!hamburger || !nav) return;

  hamburger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    hamburger.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", open);
  });

  // Fechar menu ao clicar em link
  nav.querySelectorAll(".nav__link").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      hamburger.classList.remove("active");
    });
  });

  // Fechar ao clicar fora
  document.addEventListener("click", e => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
      nav.classList.remove("open");
      hamburger.classList.remove("active");
    }
  });
}

/* -------- HEADER SCROLL -------- */
function initHeaderScroll() {
  const header = document.getElementById("header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });
}

/* -------- BACK TO TOP -------- */
function initBackTop() {
  const btn = document.getElementById("back-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* -------- SCROLL REVEAL (Intersection Observer) -------- */
function observeReveal() {
  const items = document.querySelectorAll(".reveal:not(.visible)");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger delay por index
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach(item => observer.observe(item));
}

/* -------- MARCAR SEÇÕES COM REVEAL -------- */
function addRevealClasses() {
  const selectors = [
    ".cat-card",
    ".ben-card",
    ".loja-card",
    ".social__text",
    ".social__grid",
    ".mid-banner__text",
    ".mid-banner__emojis",
    ".section__header",
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal");
      }
    });
  });
}

/* -------- SMOOTH SCROLL PARA ÂNCORAS -------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const headerH = document.getElementById("header")?.offsetHeight || 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 10;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

/* -------- CONTADOR ANIMADO (stats) -------- */
function animateCounter(el, target, duration = 1500) {
  const start = performance.now();
  const isFloat = String(target).includes(".");

  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out
    const val = progress < 1 ? target * (1 - Math.pow(1 - progress, 3)) : target;
    el.textContent = isFloat
      ? val.toFixed(0) + "%"
      : "+" + Math.floor(val).toLocaleString("pt-BR");
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function initCounters() {
  const stats = document.querySelectorAll(".stat strong");
  if (!stats.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent.trim();
        if (text.startsWith("+")) {
          const num = parseInt(text.replace(/\D/g, ""));
          animateCounter(el, num);
        } else if (text.endsWith("%")) {
          const num = parseInt(text);
          const duration = 1200;
          const start = performance.now();
          const run = (now) => {
            const p = Math.min((now - start) / duration, 1);
            el.textContent = Math.floor(num * (1 - Math.pow(1 - p, 3))) + "%";
            if (p < 1) requestAnimationFrame(run);
          };
          requestAnimationFrame(run);
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: .5 });

  stats.forEach(s => observer.observe(s));
}

/* -------- HOVER 3D NOS CARDS DE CATEGORIA -------- */
function initCardTilt() {
  document.querySelectorAll(".cat-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 12;
      card.style.transform = `translateY(-6px) rotateY(${x}deg) rotateX(${-y}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* -------- NOTIFICAÇÃO TOAST (simulada) -------- */
function showToast(msg) {
  const toast = document.createElement("div");
  toast.style.cssText = `
    position:fixed; bottom:100px; left:50%; transform:translateX(-50%);
    background:#1A3C5E; color:#fff; padding:12px 24px;
    border-radius:50px; font-family:'Nunito',sans-serif;
    font-weight:700; font-size:.9rem; z-index:99999;
    box-shadow:0 8px 24px rgba(0,0,0,.3);
    animation:fadeUp .3s ease forwards;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity .3s";
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

/* -------- INICIALIZAÇÃO GERAL -------- */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Renderiza produtos
  renderProdutos();

  // 2. Inicia filtros
  initFiltros();

  // 3. Menu mobile
  initMenu();

  // 4. Scroll do header
  initHeaderScroll();

  // 5. Botão back-to-top
  initBackTop();

  // 6. Smooth scroll
  initSmoothScroll();

  // 7. Adiciona classes reveal
  addRevealClasses();

  // 8. Inicia Intersection Observer para reveals
  setTimeout(observeReveal, 100);

  // 9. Contadores animados
  initCounters();

  // 10. Tilt nos cards (apenas desktop)
  if (window.matchMedia("(hover: hover)").matches) {
    initCardTilt();
  }

  // 11. Toast de boas-vindas
  setTimeout(() => {
    showToast("🎉 Novidades dessa semana já disponíveis!");
  }, 2000);

  console.log("✅ Shopping da Utilidade – site carregado com sucesso!");
});
