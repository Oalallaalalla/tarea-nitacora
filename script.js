const validCredential = "AUTONOMA";
const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const loginPage = document.getElementById("loginPage");
const journalPage = document.getElementById("journalPage");
const logoutButton = document.getElementById("logoutButton");
const entryForm = document.getElementById("entryForm");
const entryTitle = document.getElementById("entryTitle");
const entryCategory = document.getElementById("entryCategory");
const entryType = document.getElementById("entryType");
const entryContent = document.getElementById("entryContent");
const searchInput = document.getElementById("searchInput");
const entryList = document.getElementById("entryList");
const entryCount = document.getElementById("entryCount");
const totalEntries = document.getElementById("totalEntries");
const emptyState = document.getElementById("emptyState");

let entries = [
  {
    title: "Primera evidencia del proyecto",
    category: "Investigacion",
    type: "Texto",
    content: "Registro inicial con objetivos, acuerdos y primeras ideas del trabajo.",
    date: "20/05/2026"
  },
  {
    title: "Captura del prototipo",
    category: "Diseno",
    type: "Imagen",
    content: "Imagen de referencia o captura de pantalla del avance visual.",
    date: "20/05/2026"
  },
  {
    title: "Explicacion en video",
    category: "Presentacion",
    type: "Video",
    content: "https://www.youtube.com/",
    date: "20/05/2026"
  }
];

const typeIcons = {
  Texto: "TXT",
  Imagen: "IMG",
  Audio: "AUD",
  Video: "VID",
  Enlace: "URL"
};

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isLink(text) {
  return text.startsWith("http://") || text.startsWith("https://");
}

function renderEntries(list) {
  entryList.innerHTML = list
    .map((entry) => {
      const content = escapeHtml(entry.content);
      const media = isLink(entry.content)
        ? `<a class="entry-link" href="${content}" target="_blank" rel="noopener">Abrir enlace multimedia</a>`
        : `<p>${content}</p>`;

      return `
        <article class="entry-card">
          <div class="entry-meta">
            <span class="pill">${escapeHtml(entry.type)}</span>
            <span class="pill">${escapeHtml(entry.category)}</span>
            <span class="entry-date">${escapeHtml(entry.date)}</span>
          </div>
          <div class="media-preview">${typeIcons[entry.type] || "BIT"}</div>
          <h3>${escapeHtml(entry.title)}</h3>
          ${media}
        </article>
      `;
    })
    .join("");

  entryCount.textContent = `${list.length} entrada(s)`;
  totalEntries.textContent = entries.length;
  emptyState.classList.toggle("hidden", list.length > 0);
}

function filterEntries() {
  const search = searchInput.value.trim().toLowerCase();
  const filtered = entries.filter((entry) => {
    const text = `${entry.title} ${entry.category} ${entry.type} ${entry.content}`.toLowerCase();
    return text.includes(search);
  });

  renderEntries(filtered);
}

function today() {
  return new Date().toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === validCredential && password === validCredential) {
    form.reset();
    message.textContent = "";
    loginPage.classList.add("hidden");
    journalPage.classList.remove("hidden");
    renderEntries(entries);
    entryTitle.focus();
    return;
  }

  message.textContent = "Usuario o contrasena incorrectos.";
  message.className = "message error";
});

entryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  entries = [
    {
      title: entryTitle.value.trim(),
      category: entryCategory.value.trim(),
      type: entryType.value,
      content: entryContent.value.trim(),
      date: today()
    },
    ...entries
  ];

  entryForm.reset();
  searchInput.value = "";
  renderEntries(entries);
  entryTitle.focus();
});

searchInput.addEventListener("input", filterEntries);

logoutButton.addEventListener("click", () => {
  journalPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
  searchInput.value = "";
  message.textContent = "";
  message.className = "message";
});
