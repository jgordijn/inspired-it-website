# Moments

Voeg **Moments** toe aan een werkruimte in Pi Roam. Schrijf Markdown en plak of kies één foto (wordt JPEG). Lokaal opslaan bewaart één concept in deze browser. Voorbeeld toont Markdown zonder ruwe HTML.

**Taalcheck** stuurt de tekst zonder de fotobijlage naar Claude Haiku via de ingelogde `~/.local/bin/claude`, zonder tools. Beoordeel het voorstel en kies Overnemen of Negeren. Alleen de Pi-eigenaar kan de check en publicatie starten.

**Publiceren** vraagt bevestiging en vereist een schone, gesynchroniseerde main in `~/projects/jgordijn/inspired-it-website`. Het nieuwe moment komt bovenaan de dag (Amsterdam). De push start de bestaande GitHub Actions. Als alleen de push mislukt, controleer de lokale commit en push handmatig.

Ontwikkeling: gebruik de Node-versie van Pi Roam, voer hier `npm ci --ignore-scripts`, `npm run check`, `npm test` en `npm run test:page` uit. Installeer deze map als lokale Pi-plugin.
