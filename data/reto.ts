import type { RetoStory } from '@/types';

export const FALLING_SLINKY: RetoStory = {
  slug: 'falling-slinky',
  beats: [
    { id: 'setup',   eyebrow: 'Problema real · IYPT 2007', text: 'No es un acertijo de internet: este fue un problema oficial del Torneo Internacional de Jóvenes Físicos en 2007. Empieza así — tienes un slinky colgando de tu mano, quieto, estirado por su propio peso.' },
    { id: 'tension', text: 'Lo sueltas. En el primer instante… ¿qué hace la parte de abajo?' },
    { id: 'predict', eyebrow: 'Tu predicción queda registrada', text: '¿Qué hace el extremo inferior justo cuando sueltas el slinky?' },
    { id: 'reveal',  text: 'La parte de abajo se queda flotando, quieta en el aire, hasta que el resorte se colapsa entero sobre ella.' },
    { id: 'iypt',    eyebrow: 'Esto es el IYPT', text: 'Esto no estaba en tu libro. Es física real, todavía sin respuesta cerrada — y hay una competencia que se gana investigándola.' },
  ],
  options: [
    { id: 'fall',  label: 'Cae al tiro, como todo',        correct: false },
    { id: 'slow',  label: 'Cae, pero más lento',            correct: false },
    { id: 'float', label: 'Se queda flotando en el aire',   correct: true  },
  ],
  revealHeadline: 'Se queda flotando.',
  revealWhy: 'La parte de abajo no "sabe" que la soltaste: la onda de tensión que viaja por el resorte aún no llega. Hasta que llega, simplemente espera en el aire.',
  rewardUrl: 'https://www.youtube.com/watch?v=uiyMuHuCFo4',
};
