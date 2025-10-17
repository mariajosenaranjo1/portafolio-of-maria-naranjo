// Traduccion (navbar y footer)
const commonTranslations = {
  es: {
    "nav-about": "Sobre Mi",
    "nav-projects": "Proyectos",
    "nav-contact": "Contacto",
    "footer-social": "Mis redes sociales",
    "footer-cv-es": "Descargar CV en Español aquí",
    "footer-cv-en": "Descargar CV en Inglés",
    "footer-copy": "Copyright © 2025 María José. Todos los derechos reservados"
  },
  en: {
    "nav-about": "About Me",
    "nav-projects": "Projects",
    "nav-contact": "Contact",
    "footer-social": "My social networks",
    "footer-cv-es": "Download CV in Spanish here",
    "footer-cv-en": "Download CV in English",
    "footer-copy": "Copyright © 2025 Maria Jose. All rights reserved"
  }
};


// Cambiar idioma en elementos comunes
function changeCommonLanguage(lang) {
  const elements = document.querySelectorAll("[data-key]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-key");
    const translation = commonTranslations[lang]?.[key];
    if (translation) el.textContent = translation;
  });

  // 🔄 Actualizar el texto del botón de idioma dinámicamente
  const btn = document.querySelector(".btn-idioma");
  if (btn) {
    btn.textContent = lang === "es" ? "ES / EN" : "EN / ES";
  }
}

// Detectar clics en el menú de idioma
document.querySelectorAll(".dropdown-content a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const lang = link.textContent.trim() === "English" ? "en" : "es";

    // Guardar el idioma en localStorage
    localStorage.setItem("lang", lang);

    // Cambiar idioma en navbar y footer
    changeCommonLanguage(lang);

    // Si la página tiene traducciones propias, sincronizarlas
    if (typeof changeLanguage === "function") {
      changeLanguage(lang);
    }

    // 🔄 Actualizar texto del botón dinámicamente
    const btn = document.querySelector(".btn-idioma");
    if (btn) {
      btn.textContent = lang === "es" ? "ES / EN" : "EN / ES";
    }
  });
});

// Aplicar idioma guardado al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("lang") || "es";
  changeCommonLanguage(savedLang);

  if (typeof changeLanguage === "function") {
    changeLanguage(savedLang);
  }

  //  Ajustar botón al idioma guardado
  const btn = document.querySelector(".btn-idioma");
  if (btn) {
    btn.textContent = savedLang === "es" ? "ES / EN" : "EN / ES";
  }
});