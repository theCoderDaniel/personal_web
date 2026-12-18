# Daniel Koch · danielkoch.me

[Website ansehen](https://danielkoch.me) · [Inhalte bearbeiten](https://github.com/theCoderDaniel/personal_web/edit/main/profil.js)

Öffne **profil.js**, ändere die passende Liste und speichere mit **Commit changes** auf `main`. GitHub Pages veröffentlicht die Änderung automatisch. Den Status siehst du unter **Actions**. Die Datei `CNAME` und die DNS-Einträge bleiben unverändert.

## Fotos

1. Lade das Foto in [assets](https://github.com/theCoderDaniel/personal_web/tree/main/assets) hoch, am besten als JPG oder WebP mit kurzem Dateinamen.
2. Füge bei `fotos` eine Zeile ein, etwa `{ datei: "lauf.webp" },`. Achte auf Groß- und Kleinschreibung.
3. Das erste Foto startet die Galerie. Für den Bildausschnitt auf dem Handy kannst du einen Fokus ergänzen, etwa `{ datei: "lauf.webp", fokus: "40% 30%" },`. Der erste Wert verschiebt den Ausschnitt horizontal, der zweite vertikal.

Auf großen Bildschirmen wiederholen sich Hochformatbilder. Bei reduzierter Bewegung bleibt das erste verfügbare Bild stehen.

## Athlete und Socials

- Ergänze unter `sport` eine Zeile wie `"Swimming",`.
- Ergänze unter `socials` einen Eintrag wie `{ name: "YouTube", url: "https://www.youtube.com/@DEINNAME" },`. Ersetze den Beispielnamen durch deinen eigenen. Ohne Icon erscheint der Name als Link.
- Für ein Icon lädst du eine schwarze Grafik mit transparentem Hintergrund in `assets` hoch und ergänzt im Eintrag `icon: "youtube.svg"`. Die Seite stellt schwarze Icons weiß dar.
- In `profil.js` findest du auch Beispiele zum Aktivieren. Entferne dafür die beiden Schrägstriche am Zeilenanfang und passe den Inhalt an. Jede Zeile endet mit einem Komma. Du kannst Einträge verschieben oder löschen.
- Das Repository ist öffentlich. Nutze nur Daten, Bilder und Links, die du veröffentlichen möchtest.

## Technik

Öffne `index.html` lokal im Browser, um die Seite zu testen. Das Layout steht in `style.css`, die Interaktionen in `seite.js`. Die Wortmarke ist `assets/voran.svg`. Impressum und Datenschutz stehen in `index.html`. Prüfe die Angaben bei Änderungen von Hosting, Anbieter oder Diensten.

Instagram- und TikTok-Icons von [Font Awesome Free](https://fontawesome.com/license/free), Fonticons, Inc. · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
