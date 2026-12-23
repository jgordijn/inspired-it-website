# Ontwerpen voor Inspired IT

Start de site met `npm ci` en `npm run dev`. Open de [vergelijking](http://localhost:3000/compare/).

- Kies **Alle** voor de twee reeksen. Op een breed scherm staat Ada links en Claude rechts.
- Klik op een voorbeeld om het ontwerp in een eigen tabblad te openen.
- Kies **Vergelijk** om twee ontwerpen naast elkaar te gebruiken. Kies boven elk ontwerp een andere versie. Kies voor beide schermen dezelfde startpagina, blog of hetzelfde artikel.
- Gebruik het telefoonpictogram voor de mobiele weergave.
- Klik op een hartje om het ontwerp in deze browser te bewaren. De adresbalk bevat de link naar de actieve vergelijking.

In de ontwerpen van Ada houden de pijlen rechtsonder dezelfde pagina open in een ander ontwerp. Het rooster brengt je terug naar het overzicht.

## Zeven ontwerpen van Ada

| Code | Ontwerp | Ingang | Desktop | Mobiel |
| --- | --- | --- | --- | --- |
| A1 | [Polder](http://localhost:3000/concepts/polder/) | Je stelt jezelf voor tegen een Nederlands landschap. | [1440 px](desktop/polder.webp) | [390 px](mobile/polder.webp) |
| A2 | [Signaal](http://localhost:3000/concepts/signal/) | Een bewegende golf laat de technische kant zien. | [1440 px](desktop/signal.webp) | [390 px](mobile/signal.webp) |
| A3 | [De krant](http://localhost:3000/concepts/gazette/) | Het nieuwste artikel opent als voorpaginaverhaal. | [1440 px](desktop/gazette.webp) | [390 px](mobile/gazette.webp) |
| A4 | [Affiche](http://localhost:3000/concepts/poster/) | Je projecten staan vooraan. Open een project voor de details. | [1440 px](desktop/poster.webp) | [390 px](mobile/poster.webp) |
| A5 | [Arcade](http://localhost:3000/concepts/arcade/) | Een werkplek in pixels. Een knop opent een willekeurig artikel. | [1440 px](desktop/arcade.webp) | [390 px](mobile/arcade.webp) |
| A6 | [Boekenkast](http://localhost:3000/concepts/library/) | Elk artikel heeft een eigen boekomslag. Je kunt ook een lijst kiezen. | [1440 px](desktop/library.webp) | [390 px](mobile/library.webp) |
| A7 | [Prisma](http://localhost:3000/concepts/prism/) | Opdrachtgevers zien direct wat je voor hun team kunt doen. | [1440 px](desktop/prism.webp) | [390 px](mobile/prism.webp) |

![Twee ontwerpen in de vergelijking](compare.png)

De [illustraties en bijbehorende prompts](illustrations.md) horen bij deze ontwerpen. De inhoud komt uit de bestaande artikelen, evenementen en Moments. Alle gepubliceerde artikelen zijn beschikbaar. De twee reeksen delen alleen hun routes met de galerij.

## Controle

Gebruik de eerste twee opdrachten voor de voorbeelden en de laatste twee voor de productieversie.

```sh
SHOW_DRAFTS=true npm run build
node scripts/check-designs.js
SHOW_DRAFTS=false npm run build
node scripts/check-designs.js --production
```

De tweede controle bevestigt dat de productieversie geen routes voor de ontwerpen of de galerij bevat. De galerij en de ontwerpen tellen niet mee in de bezoekstatistieken.

## Overdracht

De zeven ontwerpen staan in commit `d2aeb6d`. Daarna is de bestaande ontwerpbranch toegevoegd. De huidige startpagina blijft actief. Jeroen kan nu een ontwerp kiezen of onderdelen van verschillende ontwerpen combineren.
