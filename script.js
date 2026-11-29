// Datos de Camila Pinos
const camilaData = {
  nombre: "Camila Pinos",
  areas: ["Dibujo", "Fotografía", "Animación", "Blender"],
  habilidades: [
    {
      titulo: "Dibujo e Ilustración",
      descripcion: "Bocetación, línea, color y diseño de personajes con enfoque narrativo."
    },
    {
      titulo: "Fotografía",
      descripcion: "Composición, manejo de luz natural y artificial, y dirección visual."
    },
    {
      titulo: "Animación",
      descripcion: "Principios de movimiento, timing, expresión y secuencias dinámicas."
    },
    {
      titulo: "Blender (3D)",
      descripcion: "Modelado 3D, texturizado, iluminación de escenas y renders estilizados."
    }
  ],
  proyectos: [
    {
      id: 1,
      nombre: "Ecos de Luz",
      categoria: "Fotografía",
      descripcion: "Serie fotográfica explorando contrastes de luz, sombras y atmósfera urbana.",
      imagen: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 2,
      nombre: "Refugio Isométrico",
      categoria: "Blender",
      descripcion: "Escena 3D modelada y renderizada en Blender con iluminación cálida y detalles estilizados.",
      imagen: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 3,
      nombre: "Trazos en Movimiento",
      categoria: "Animación",
      descripcion: "Pieza animada enfocada en fluidez de movimiento, transiciones y ritmo visual.",
      imagen: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 4,
      nombre: "Cuaderno de Sombras",
      categoria: "Dibujo",
      descripcion: "Estudios de figura, expresión y textura realizados a mano y en formato digital.",
      imagen: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=700&q=80"
    }
  ]
};

// 1. Renderizar habilidades
const skillsContainer = document.getElementById("skills-container");
skillsContainer.innerHTML = camilaData.habilidades
  .map(
    (skill) => `
    <article class="card">
      <h3>${skill.titulo}</h3>
      <p>${skill.descripcion}</p>
    </article>
  `
  )
  .join("");

// 2. Interacción JS #1: Filtrado dinámico de galería por categoría
const filterButtonsContainer = document.getElementById("filter-buttons");
const galleryGrid = document.getElementById("gallery-grid");
const categories = ["Todos", ...camilaData.areas];
let activeCategory = "Todos";

function renderFilterButtons() {
  filterButtonsContainer.innerHTML = categories
    .map(
      (cat) => `
      <button
        type="button"
        class="btn btn-outline ${cat === activeCategory ? "active" : ""}"
        data-category="${cat}"
      >
        ${cat}
      </button>
    `
    )
    .join("");

  filterButtonsContainer.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      renderFilterButtons();
      renderGallery();
    });
  });
}

// 3. Interacción JS #2: Modal de vista previa al seleccionar un proyecto
const modalBackdrop = document.getElementById("project-modal");
const modalImg = document.getElementById("modal-img");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const closeModalBtn = document.getElementById("close-modal");

function openProjectModal(project) {
  modalImg.src = project.imagen;
  modalImg.alt = project.nombre;
  modalCategory.textContent = project.categoria;
  modalTitle.textContent = project.nombre;
  modalDesc.textContent = project.descripcion;
  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeProjectModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeProjectModal();
});

function renderGallery() {
  const filtered =
    activeCategory === "Todos"
      ? camilaData.proyectos
      : camilaData.proyectos.filter((p) => p.categoria === activeCategory);

  galleryGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="project-card" data-id="${item.id}">
        <img class="project-thumb" src="${item.imagen}" alt="${item.nombre}" />
        <div class="project-body">
          <span class="tag">${item.categoria}</span>
          <h3>${item.nombre}</h3>
          <p style="color: var(--muted); font-size: 0.9rem;">${item.descripcion}</p>
        </div>
      </article>
    `
    )
    .join("");

  galleryGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const selected = camilaData.proyectos.find((p) => p.id === Number(card.dataset.id));
      if (selected) openProjectModal(selected);
    });
  });
}

renderFilterButtons();
renderGallery();

// 4. Interacción JS #3: Cambio de tema (Oscuro / Claro)
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "Modo Oscuro" : "Modo Claro";
  drawCanvasComposition();
});

// 5. Composición gráfica en Canvas
const canvas = document.getElementById("art-canvas");
const ctx = canvas.getContext("2d");
const regenerateBtn = document.getElementById("regenerate-canvas");

function drawCanvasComposition() {
  const w = canvas.width;
  const h = canvas.height;
  const isLight = document.body.classList.contains("light-mode");

  // Fondo degradado
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  if (isLight) {
    bgGrad.addColorStop(0, "#f3e8ff");
    bgGrad.addColorStop(1, "#fce7f3");
  } else {
    bgGrad.addColorStop(0, "#17132b");
    bgGrad.addColorStop(1, "#2a1229");
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  const palette = ["#a855f7", "#ec4899", "#38bdf8", "#f59e0b", "#c084fc"];

  // Círculos geométricos superpuestos
  for (let i = 0; i < 14; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = 18 + Math.random() * 55;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = palette[i % palette.length];
    ctx.globalAlpha = 0.25 + Math.random() * 0.35;
    ctx.fill();
  }

  // Líneas orgánicas / ondas
  ctx.globalAlpha = 0.85;
  for (let wave = 0; wave < 3; wave++) {
    ctx.beginPath();
    const baseY = h * (0.3 + wave * 0.2);
    const amp = 16 + Math.random() * 20;
    const freq = 0.012 + Math.random() * 0.01;
    const phase = Math.random() * Math.PI * 2;

    for (let x = 0; x <= w; x += 8) {
      const y = baseY + Math.sin(x * freq + phase) * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = palette[(wave + 1) % palette.length];
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  // Firma / etiqueta en Canvas
  ctx.globalAlpha = 1;
  ctx.font = "600 14px system-ui, sans-serif";
  ctx.fillStyle = isLight ? "#1f2937" : "#f9fafb";
  ctx.fillText("Camila Pinos — Composición Canvas", 20, h - 18);
}

drawCanvasComposition();
regenerateBtn.addEventListener("click", drawCanvasComposition);

// 6. Formulario demostrativo
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  formStatus.textContent = `¡Gracias, ${name}! Tu mensaje demostrativo se ha registrado para Camila Pinos.`;
  contactForm.reset();
});