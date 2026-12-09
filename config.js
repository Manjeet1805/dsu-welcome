// Zentrale Einstellungen. Nur diese Datei muss normalerweise angepasst werden.
window.SITE_CONFIG = {
  // Oeffentliche URL des Videos aus Cloudflare R2.
  VIDEO_URL: "https://pub-810144e9d2da4271830db39c63667a63.r2.dev/THANK%20YOU_web.mp4",
  // Optional: Vorschaubild (z. B. video-poster.webp aus dem Bucket). Leer lassen = erstes Videobild.
  POSTER_URL: "",
  // Standard-Typeform (Hauptseite ohne Creator-Pfad)
  TYPEFORM_ID: "Mw4TdeMV",
  TYPEFORM_DOMAIN: "dsutrain.typeform.com",
  // Optional: Meta Pixel ID. Leer lassen = kein Tracking.
  PIXEL_ID: "1383668580631493",

  // Creator-spezifische Typeforms.
  // Neuen Creator hinzufuegen: einfach neuen Eintrag mit Typeform-ID anlegen.
  CREATORS: {
    v1: { TYPEFORM_ID: "qWUojDun" }
    // v2: { TYPEFORM_ID: "HIER_NEUE_ID" },
  }
};
