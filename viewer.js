const STORAGE_KEY = "autonoma_bitacora_sections";
const validCredential = "AUTONOMA";
const totalSections = 16;
const viewerLoginPage = document.getElementById("viewerLoginPage");
const viewerPage = document.getElementById("viewerPage");
const viewerLoginForm = document.getElementById("viewerLoginForm");
const viewerUsername = document.getElementById("viewerUsername");
const viewerPassword = document.getElementById("viewerPassword");
const viewerMessage = document.getElementById("viewerMessage");
const viewerLogoutButton = document.getElementById("viewerLogoutButton");
const viewerGrid = document.getElementById("viewerGrid");
const viewerSearch = document.getElementById("viewerSearch");

function defaultSections() {
  return Array.from({ length: totalSections }, (_, index) => ({
    id: index + 1,
    learningResult: "",
    summary: "",
    image: ""
  }));
}

function loadSections() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : defaultSections();
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderViewer(sections) {
  viewerGrid.innerHTML = sections
    .map((section) => {
      const hasContent = section.learningResult || section.summary || section.image;
      return `
        <article class="viewer-card ${hasContent ? "" : "draft"}">
          <div class="viewer-image">
            ${section.image ? `<img src="${section.image}" alt="Imagen de la seccion ${section.id}">` : `<span>Seccion ${section.id}</span>`}
          </div>
          <div class="viewer-body">
            <span class="pill">Seccion ${section.id}</span>
            <h2>Seccion ${section.id}</h2>
            <h3>Resultados de aprendizaje</h3>
            <p>${section.learningResult ? escapeHtml(section.learningResult) : "Pendiente de publicar."}</p>
            <h3>Resumen</h3>
            <p>${section.summary ? escapeHtml(section.summary) : "Pendiente de publicar."}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function getFilteredSections() {
  const search = viewerSearch.value.trim().toLowerCase();
  return loadSections().filter((section) => {
    const text = `seccion ${section.id} ${section.learningResult} ${section.summary}`.toLowerCase();
    return text.includes(search);
  });
}

function refreshViewer() {
  renderViewer(getFilteredSections());
}

viewerLoginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (viewerUsername.value.trim() === validCredential && viewerPassword.value.trim() === validCredential) {
    viewerLoginPage.classList.add("hidden");
    viewerPage.classList.remove("hidden");
    viewerLoginForm.reset();
    viewerMessage.textContent = "";
    refreshViewer();
    return;
  }

  viewerMessage.textContent = "Usuario o contrasena incorrectos.";
  viewerMessage.className = "message error";
});

viewerLogoutButton.addEventListener("click", () => {
  viewerPage.classList.add("hidden");
  viewerLoginPage.classList.remove("hidden");
  viewerSearch.value = "";
});

viewerSearch.addEventListener("input", refreshViewer);
window.addEventListener("focus", refreshViewer);
window.addEventListener("storage", refreshViewer);
