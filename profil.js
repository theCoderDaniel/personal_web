// Deine Seite – eine Zeile pro Eintrag, jeweils mit Komma.
// Alles in dieser Datei ist öffentlich.
const profil = {
  name: "Daniel Koch",
  email: "daniel.koch018@gmail.com",
  ort: "Regensburg, Deutschland",

  // Bilder in assets/ hochladen. Das erste Bild startet die Galerie.
  // Optionaler Fokus fürs Handy: horizontal, dann vertikal. Standard ist die Mitte.
  // Optional: „anheben“ schiebt das Motiv nach oben (in Prozent der Bildhöhe).
  fotos: [
    { datei: "gym.jpg", fokus: "55% 28%" },
    { datei: "museum.jpg", fokus: "35% 36%", anheben: 7 },
    { datei: "sieg.jpg", fokus: "56% 37%" },
    // { datei: "lauf.webp" },
  ],

  // Athlete – die Reihenfolge hier bestimmt die Reihenfolge im Laufband.
  sport: [
    "Running",
    "Wrestling",
    "Strength Training",
    // "Swimming",
  ],

  // Socials – ohne Icon erscheint der Name als Link. Icons liegen in assets/.
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/dknt.0/", icon: "instagram.svg" },
    { name: "TikTok", url: "https://www.tiktok.com/@dxnielrgb", icon: "tiktok.svg" },
    // { name: "YouTube", url: "https://www.youtube.com/@DEINNAME" },
  ],
};
