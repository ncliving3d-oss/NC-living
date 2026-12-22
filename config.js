/* ====== HIER PFLEGST DU DEINE SEITE ======
   Bilder: Datei einfach zu den anderen Dateien hochladen (kurzer Name ohne
   Leerzeichen/Umlaute, z. B. herzkette-1.jpg) und unten den Dateinamen eintragen.
   Ein Produkt kann mehrere Bilder haben - dann erscheinen im Shop Pfeile zum Durchklicken.

   Neues Produkt hinzufügen: einen kompletten Block { ... } kopieren, ein Komma
   dahinter setzen und die Werte anpassen. Produkt entfernen: den Block löschen.
   Link leer lassen ("") = Button wird automatisch ausgeblendet. */
window.NC = {
  whatsapp: "4915679824183",           // Nummer ohne + und ohne Nullen am Anfang
  email: "nc.living3d@gmail.com",

  // Social-Media-Symbole oben in der Kopfzeile, im Kontaktbereich und in der Fußzeile.
  // Einfach den Link eintragen – leer lassen ("") = Symbol wird ausgeblendet.
  // Möglich sind: Instagram, Etsy, Facebook, TikTok
  social: [
    { name: "Instagram", url: "https://www.instagram.com/nc_living3d?fqnt=MTZma3l4eno2N3B4bw%3D%3D&utm_source=qr" },   // z. B. "https://www.instagram.com/DEIN_NAME"
    { name: "Etsy",      url: "https://nclivingde.etsy.com" }
  ],
  plattformen: [
    { name: "eBay",         url: "", text: "Unsere Artikel bei eBay" },
    { name: "Kleinanzeigen", url: "", text: "Direkt aus der Region" },
    { name: "Etsy",         url: "https://nclivingde.etsy.com", text: "Handgemachtes bei Etsy" }
  ],
  produkte: [
    {
      titel: "Herzkette",
      kategorie: "Fensterdekoration",
      // Beispiel mit mehreren Fotos: bilder: ["herzkette-1.jpg","herzkette-2.jpg","herzkette-3.jpg"]
      bilder: ["Herz2","Herz3"],
      text: "Gedruckte Herzen, aneinander aufgereih, oder als Paar nebeneinander.",
      link: "https://www.etsy.com/de/listing/4620367213/fensterdeko-herzen-4er-kette-weiss-o?ref=share_ios_native_control"
    },
    {
      titel: "Tannenbaumkette",
      kategorie: "Fensterdekoration",
      // Beispiel mit mehreren Fotos: bilder: ["herzkette-1.jpg","herzkette-2.jpg","herzkette-3.jpg"]
      bilder: ["Tannenbaum1","Tannenbaum2","Tannenbaum3"],
      text: "Gedruckte Tannenbäume, aneinander aufgereiht, oder als Paar nebeneinander",
      link: ""
    },
     {
      titel: "Engel",
      kategorie: "Wohndekoration",
      // Beispiel mit mehreren Fotos: bilder: ["herzkette-1.jpg","herzkette-2.jpg","herzkette-3.jpg"]
      bilder: ["Engel1","Engel2","Engel3"],
      text: "Ein wunderschön designter Engel mit einem Leuchtenden Herzen",
      link: ""
    },
     {
      titel: "Haus",
      kategorie: "Wohndekoration",
      // Beispiel mit mehreren Fotos: bilder: ["herzkette-1.jpg","herzkette-2.jpg","herzkette-3.jpg"]
      bilder: ["Haus1","Haus2","Haus3"],
      text: "Ein wunderschön designtes 2 Teilig Steck Haus - Perfekt als Paar oder einzeln aufstellbar",
      link: ""
    }
  ]
};
