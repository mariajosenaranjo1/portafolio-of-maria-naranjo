const translations = {
  es: {
    "contact_title": "Contáctame",
    "field_name": "Nombre",
    "field_email": "Email",
    "field_subject": "Asunto",
    "field_message": "Mensaje",
    "button_send": "Enviar"
  },
  en: {
    "contact_title": "Contact Me",
    "field_name": "Name",
    "field_email": "Email",
    "field_subject": "Subject",
    "field_message": "Message",
    "button_send": "Send"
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
