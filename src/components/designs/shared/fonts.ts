import {
  Anton,
  Archivo,
  Barlow,
  Besley,
  Figtree,
  Gabarito,
  Geist,
  Geist_Mono,
  Instrument_Sans,
  JetBrains_Mono,
  Literata,
  Michroma,
} from 'next/font/google';

// Self-hosted at build time: the visitor makes no request to Google.
// `preload: false` because every variant shares this module but uses at most two families.
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f-archivo', preload: false });
const geist = Geist({ subsets: ['latin'], variable: '--f-geist', preload: false });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--f-geist-mono', preload: false });
const gabarito = Gabarito({ subsets: ['latin'], variable: '--f-gabarito', preload: false });
const figtree = Figtree({ subsets: ['latin'], variable: '--f-figtree', preload: false });
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--f-anton', preload: false });
const barlow = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-barlow', preload: false });
const besley = Besley({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--f-besley', preload: false });
const literata = Literata({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--f-literata', preload: false });
const michroma = Michroma({ subsets: ['latin'], weight: '400', variable: '--f-michroma', preload: false });
const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--f-instrument', preload: false });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--f-jetbrains', preload: false });

export const FONTS = {
  cut: archivo.variable,
  thread: `${geist.variable} ${geistMono.variable}`,
  ladder: `${gabarito.variable} ${figtree.variable}`,
  poster: `${anton.variable} ${barlow.variable}`,
  ink: `${besley.variable} ${literata.variable}`,
  cinema: `${michroma.variable} ${instrument.variable}`,
  terminal: jetbrains.variable,
};
