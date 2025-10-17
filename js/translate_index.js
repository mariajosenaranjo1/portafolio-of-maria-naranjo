const translations = {
  es: {
    "about-title": "Sobre Mi",
    "about-text": "Soy una estudiante de Desarrollo Web enfocada en Backend. Trabajo con JavaScript, HTML y CSS, y utilizo C++ para fortalecer mi lógica de programación. Me apasiona crear soluciones eficientes y seguras que aporten valor a los proyectos.",
    "skills-title": "Habilidades",
    "skill-js-text": "Desarrollo interactividad y funciones dinámicas que hacen las páginas web más atractivas.",
    "skill-html-text": "Estructuro el contenido de los sitios web de manera clara y semántica.",
    "skill-css-text": "Aplico estilos y diseño responsivo para crear interfaces modernas y fáciles de usar.",
    "skill-cpp-text": "Refuerzo mi lógica de programación y resolución de problemas, lo que me ayuda a escribir código más eficiente en el desarrollo web."
  },
  en: {
    "about-title": "About Me",
    "about-text": "I'm a Web Development student focused on Backend. I work with JavaScript, HTML, and CSS, and I use C++ to strengthen my programming logic. I'm passionate about creating efficient and secure solutions that add value to projects.",
    "skills-title": "Skills",
    "skill-js-text": "I develop interactivity and dynamic functions that make websites more engaging.",
    "skill-html-text": "I structure website content in a clear and semantic way.",
    "skill-css-text": "I apply styles and responsive design to create modern and user-friendly interfaces.",
    "skill-cpp-text": "I reinforce my programming logic and problem-solving, which helps me write more efficient code in web development."
  }
};

// Función para aplicar traducción de esta página
function changeLanguage(lang) {
  const elements = document.querySelectorAll("[data-key]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-key");
    const translation = translations[lang]?.[key];
    if (translation) el.textContent = translation;
  });
}
