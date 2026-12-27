# Ontwerpen voor Inspired IT

Installeer de pakketten met `npm ci`. Start de site met `npm run dev`. Open de [zes nieuwe ontwerpen](http://localhost:3000/compare/?set=new).

- Kies **Naast Cut** bij een nieuw ontwerp. Met **Volgende** wissel je het ontwerp van Ada. Cut blijft rechts staan. [Begin met B3 naast Cut](http://localhost:3000/compare/?set=new&pair=B3.C1).
- Kies **Alle** voor het volledige overzicht. De eerste zeven paren tonen de eerdere ontwerpen van Ada en Claude naast elkaar.
- Klik op een voorbeeld om het ontwerp in een eigen tabblad te openen.
- Kies **Vergelijk** om twee ontwerpen naast elkaar te gebruiken. Kies boven elk ontwerp een andere versie. Kies voor beide schermen de startpagina, de blog, het nieuwste gedeelde artikel of **AI Coding Ladder**.
- Gebruik het telefoonpictogram voor de mobiele weergave.
- Klik op een hartje om het ontwerp in deze browser te bewaren. De adresbalk bevat de link naar de actieve vergelijking.

In de ontwerpen van Ada houden de pijlen dezelfde pagina open in een ander ontwerp van die reeks. De ontwerpcode brengt je terug naar het overzicht.

## Zes ontwerpen rond AI en softwareontwikkeling

| Code | Ontwerp | Wat ziet een bezoeker als eerste? | Desktop | Mobiel |
| --- | --- | --- | --- | --- |
| B1 | [Signatuur](http://localhost:3000/concepts/signature/) | Een standpunt over het bewijs dat AI-code werkt. | [1440 px](desktop/signature.webp) | [390 px](mobile/signature.webp) |
| B2 | [Praktijk](http://localhost:3000/concepts/practice/) | Wat een team in een workshop of op de werkvloer leert. | [1440 px](desktop/practice.webp) | [390 px](mobile/practice.webp) |
| B3 | [Ladder](http://localhost:3000/concepts/ladder/) | Je eigen model voor het delegeren van werk aan AI. | [1440 px](desktop/ladder.webp) | [390 px](mobile/ladder.webp) |
| B4 | [Leesroute](http://localhost:3000/concepts/route/) | De rol van een ontwikkelaar als AI de code schrijft. | [1440 px](desktop/route.webp) | [390 px](mobile/route.webp) |
| B5 | [Portret](http://localhost:3000/concepts/portrait/) | De persoon die software maakt en teams daarin opleidt. | [1440 px](desktop/portrait.webp) | [390 px](mobile/portrait.webp) |
| B6 | [Column](http://localhost:3000/concepts/column/) | De auteur en vier geselecteerde artikelen. | [1440 px](desktop/column.webp) | [390 px](mobile/column.webp) |

![Signatuur en Ladder in de vergelijking](compare-new.png)

Mijn voorkeur is [B3](http://localhost:3000/concepts/ladder/). Het beeld hoort bij een eigen publicatie. Een bezoeker kan vanaf de startpagina je werkwijze lezen of je workshops bekijken. [Vergelijk B1 en B3](http://localhost:3000/compare/?set=new&pair=B1.B3) om het verschil tussen een stelling en een geïllustreerd model te zien.

### Keuzes en bronnen

- Claude Opus 5.6 koos na de schermbeoordeling voor de stelling van B1. Gemini Neon 4 koos voor de sprekersvraag van B4. Beide beoordelingen wezen op B3 als sterkste eigen beeld. Ze kregen uitsluitend de nieuwe schermen van Ada te zien.
- Het handschrift bij B1 en B2 komt terug in de naam Inspired IT. De oranje punt in het beeldmerk van B3 en B4 komt terug als zon in de prenten. B5 en B6 gebruiken een inktschets op basis van het bestaande profielbeeld. Het blijft een interpretatie. Controleer de gelijkenis voordat dit portret op de openbare site komt.
- [IBM Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview) onderscheidt expressieve koppen van functionele tekst. De ontwerpen gebruiken grote koppen en rustige navigatie. [IBM Design Language](https://www.ibm.com/design/language/illustration/overview/) adviseert om illustraties één duidelijke taak te geven. De ladder staat voor delegeren. Het vergrootglas staat voor controleren.
- [USWDS](https://designsystem.digital.gov/components/typography/) adviseert ongeveer 66 tekens per regel voor lange teksten. De leeskolom gebruikt maximaal 66ch. [GOV.UK](https://design-system.service.gov.uk/styles/layout/) adviseert één kolom op smalle schermen. Dat geldt ook voor de diensten en de praktijkvoorbeelden.
- De [Stanford-richtlijnen voor geloofwaardigheid](https://credibility.stanford.edu/guidelines/) adviseren om deskundigheid controleerbaar te maken. De links bij de lezing leiden naar de sessies. De namen van organisaties duiden aan waar Jeroen een sessie gaf. De bron voor zijn werkervaring is de [bestaande profielpagina](../../src/pages/about/index.tsx).
- De inhoudsopgave van [The AI Coding Ladder](http://localhost:3000/concepts/ladder/blog/the-ai-coding-ladder/) verwijst naar de oorspronkelijke niveaus 0 tot en met 6. Niveau 7 verwijst naar [The Product Owner](http://localhost:3000/concepts/ladder/blog/level-7-the-product-owner/). De bestaande artikelen blijven intact.

## Eerdere zeven ontwerpen van Ada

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

De eerste zeven ontwerpen staan in commit `d2aeb6d`. De zes nieuwe ontwerpen staan op dezelfde ontwerpbranch en gebruiken dezelfde galerij. De ontwerpen van Claude blijven ongewijzigd. De openbare startpagina blijft actief. Er is nog geen ontwerp gekozen voor productie.
