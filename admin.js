const STORAGE_KEY = "autonoma_bitacora_sections";
const validCredential = "AUTONOMA";
const totalSections = 16;

const loginPage = document.getElementById("loginPage");
const adminPage = document.getElementById("adminPage");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const logoutButton = document.getElementById("logoutButton");
const sectionNav = document.getElementById("sectionNav");
const sectionForm = document.getElementById("sectionForm");
const currentBadge = document.getElementById("currentBadge");
const currentTitle = document.getElementById("currentTitle");
const learningResult = document.getElementById("learningResult");
const summary = document.getElementById("summary");
const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");
const saveMessage = document.getElementById("saveMessage");

let currentSection = 1;
let sections = loadSections();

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

function saveSections() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sections));
}

function renderNav() {
  sectionNav.innerHTML = sections
    .map((section) => `
      <button class="section-tab ${section.id === currentSection ? "active" : ""}" type="button" data-id="${section.id}">
        <span>${section.id}</span>
        <strong>Seccion ${section.id}</strong>
      </button>
    `)
    .join("");
}

function renderEditor() {
  const section = sections.find((item) => item.id === currentSection);
  currentBadge.textContent = `Seccion ${section.id}`;
  currentTitle.textContent = `Seccion ${section.id}`;
  learningResult.value = section.learningResult;
  summary.value = section.summary;
  imageInput.value = "";
  saveMessage.textContent = "";
  renderImage(section.image);
  renderNav();
}

function renderImage(image) {
  if (!image) {
    imagePreview.className = "image-preview empty";
    imagePreview.textContent = "Sin imagen cargada";
    return;
  }

  imagePreview.className = "image-preview";
  imagePreview.innerHTML = `<img src="${image}" alt="Imagen cargada de la seccion">`;
}

function readImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 1200;
        const scale = Math.min(1, maxWidth / image.width);
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === validCredential && password === validCredential) {
    loginPage.classList.add("hidden");
    adminPage.classList.remove("hidden");
    renderEditor();
    return;
  }

  message.textContent = "Usuario o contrasena incorrectos.";
  message.className = "message error";
});

sectionNav.addEventListener("click", (event) => {
  const button = event.target.closest(".section-tab");
  if (!button) return;
  currentSection = Number(button.dataset.id);
  renderEditor();
});

imageInput.addEventListener("change", async () => {
  const file = imageInput.files[0];
  if (!file) return;
  const image = await readImage(file);
  renderImage(image);
});

sectionForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const section = sections.find((item) => item.id === currentSection);
  const file = imageInput.files[0];

  section.learningResult = learningResult.value.trim();
  section.summary = summary.value.trim();
  if (file) section.image = await readImage(file);

  saveSections();
  saveMessage.textContent = "Seccion guardada y publicada en la vista de visualizacion.";
  renderEditor();
});

logoutButton.addEventListener("click", () => {
  adminPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
  loginForm.reset();
});
