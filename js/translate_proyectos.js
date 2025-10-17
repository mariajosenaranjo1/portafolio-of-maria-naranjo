const translations = {
  es: {
    "projects-title": "Proyectos",
    "project1-title": "Santoro",
    "project1-description": "Descripción: Galería de imágenes de una tienda de muebles.",
    "project1-link-text": "Enlace:",
    "project1-link": "Haz clic aquí",

    "project2-title": "Bienes Raíces",
    "project2-description": "Descripción: Página web de bienes raíces.",
    "project2-link-text": "Enlace:",
    "project2-link": "Haz clic aquí",

    "project3-title": "Halo Torneo",
    "project3-description": "Descripción: Página de un torneo de Halo con equipos y resultados.",
    "project3-link-text": "Enlace:",
    "project3-link": "Haz clic aquí",

    "project4-title": "Markethax",
    "project4-description": "Descripción: Tienda con variedad de productos para todo público.",
    "project4-link-text": "Enlace:",
    "project4-link": "Haz clic aquí",

    "project5-title": "Toyverse",
    "project5-description": "Descripción: Tienda de figuras de colección de Marvel y DC.",
    "project5-link-text": "Enlace:",
    "project5-link": "Haz clic aquí",

       "project6-title": "FitZone",
    "project6-description": "Tienda de articulos y ropa deportiva apta para adultos y niños",
    "project6-link-text": "Enlace:",
    "project6-link": "Haz clic aquí"
  },
  en: {
    "projects-title": "Projects",
    "project1-title": "Santoro",
    "project1-description": "Description: Image gallery for a furniture store.",
    "project1-link-text": "Link:",
    "project1-link": "Click here",

    "project2-title": "Real Estate",
    "project2-description": "Description: Real estate website.",
    "project2-link-text": "Link:",
    "project2-link": "Click here",

    "project3-title": "Halo Tournament",
    "project3-description": "Description: Halo tournament page showing teams and results.",
    "project3-link-text": "Link:",
    "project3-link": "Click here",

    "project4-title": "Markethax",
    "project4-description": "Description: Online store with products for everyone.",
    "project4-link-text": "Link:",
    "project4-link": "Click here",

    "project5-title": "Toyverse",
    "project5-description": "Description: Collectible superhero figures from Marvel and DC.",
    "project5-link-text": "Link:",
    "project5-link": "Click here",

    "project6-title": "FitZone",
    "project6-description": "Description: Store selling sportswear and accessories for adults and children. ",
    "project6-link-text": "Link:",
    "project6-link": "Click here",

  }
};


function changeLanguage(lang) {
  const elements = document.querySelectorAll("[data-key]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-key");
    const translation = translations[lang]?.[key];
    if (translation) el.textContent = translation;
  });
}
