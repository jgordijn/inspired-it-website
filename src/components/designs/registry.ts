import type { Design } from './types';
import Cinema from './variants/Cinema';
import Cut from './variants/Cut';
import Ink from './variants/Ink';
import Ladder from './variants/Ladder';
import Poster from './variants/Poster';
import Terminal from './variants/Terminal';
import Thread from './variants/Thread';

export const DESIGNS: Design[] = [
  {
    id: 'cut',
    name: 'Cut',
    idea: 'Het logo wordt de huisstijl. De hoek van 45° komt terug in elke foto en knop. De punt van de "i" geeft de accentkleur.',
    bestFor: 'Een zakelijke site die herkenbaar Inspired IT blijft.',
    watchOut: 'Dit is de minst verrassende keuze.',
    swatches: ['#143a59', '#1d4b70', '#e8f0f6', '#ff6b3d'],
    fonts: 'Archivo',
    ...Cut,
  },
  {
    id: 'thread',
    name: 'Thread',
    idea: 'De site werkt als een agent-app. Elk artikel is een thread in de zijbalk. De home is een gesprek: de bezoeker kiest een vraag en krijgt jouw antwoord. Geel is altijd de stem van de mens.',
    bestFor: 'Lezers die van artikel naar artikel gaan. Alle artikelen zijn altijd één klik weg.',
    watchOut: 'Sommige bezoekers verwachten een echte chatbot. Het invoerveld is een zoekveld en zegt dat ook.',
    swatches: ['#ffffff', '#f2f2f0', '#1b1b19', '#ffe070'],
    fonts: 'Geist, Geist Mono',
    ...Thread,
  },
  {
    id: 'ladder',
    name: 'Ladder',
    idea: 'Jouw AI Coding Ladder is de home. De bezoeker kiest de trede van zijn team en ziet het goede deel, het slechte deel en het artikel voor de volgende trede. De "i" uit het logo is de klimmer.',
    bestFor: 'Klanten: de site begint bij hun situatie en eindigt bij jouw hulp.',
    watchOut: 'De site hangt aan dit ene model. Een nieuw niveau vraagt een aanpassing.',
    swatches: ['#1d1f6e', '#2f6fe0', '#a9dbe8', '#fddc86', '#f58f5b'],
    fonts: 'Gabarito, Figtree',
    ...Ladder,
  },
  {
    id: 'poster',
    name: 'Poster',
    idea: 'Elk artikel is een affiche met een eigen illustratie. Ik heb alle 25 illustraties in code getekend. De titels zijn sterk genoeg om het beeld te dragen, dus de AI-covers zijn niet nodig.',
    bestFor: 'Opvallen en delen. Een affiche is ook direct een afbeelding voor LinkedIn.',
    watchOut: 'Elk nieuw artikel heeft een kleine illustratie nodig. Zonder illustratie toont de site een standaardvorm.',
    swatches: ['#ff4b33', '#2340ff', '#ffc933', '#ffb3d4', '#140c0a'],
    fonts: 'Anton, Barlow',
    ...Poster,
  },
  {
    id: 'ink',
    name: 'Ink',
    idea: 'Eén kleur inkt op wit papier. Artikelen, moments en events staan samen in één logboek op datum. De balken links tonen hoe actief elke maand was en zijn ook de navigatie.',
    bestFor: 'Lezen, en een groter podium voor je moments.',
    watchOut: 'De site voelt persoonlijk, niet commercieel. Diensten staan pas onderaan.',
    swatches: ['#2430c4', '#ffffff', '#eceefc', '#0d1147'],
    fonts: 'Besley, Literata',
    ...Ink,
  },
  {
    id: 'cinema',
    name: 'Cinema',
    idea: 'Je covers zijn filmbeelden, dus krijgen ze het hele scherm. Artikelen zonder cover krijgen een titelkaart. Je opdrachtgevers en events zijn de aftiteling.',
    bestFor: 'Als je de AI-covers wilt houden en wilt laten zien.',
    watchOut: 'Alleen een donker thema. De covers zijn 1024 px breed: op een groot scherm heb je scherpere bestanden nodig.',
    swatches: ['#0a0f1c', '#151c2e', '#cfe3ff', '#5b1e2f', '#154049'],
    fonts: 'Michroma, Instrument Sans',
    ...Cinema,
  },
  {
    id: 'terminal',
    name: 'Terminal',
    idea: 'Een TUI, zoals je dagelijkse gereedschap. De hele site werkt met het toetsenbord: j/k, enter, / en ?. Een voorbeeldvenster toont het artikel voordat je het opent.',
    bestFor: 'Ontwikkelaars. Zij begrijpen deze site direct.',
    watchOut: 'Managers en klanten zonder technische achtergrond zien vooral een terminal.',
    swatches: ['#0f2130', '#f7a8b8', '#a3d9a5', '#8cc8f2', '#f4f7f8'],
    fonts: 'JetBrains Mono',
    ...Terminal,
  },
];
