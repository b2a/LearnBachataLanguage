/** Minimaler localStorage-Ersatz, damit die Module in Node laufen. Vor allen App-Modulen importieren. */
const data = new Map();
globalThis.localStorage = {
  get length() { return data.size; },
  key: (i) => [...data.keys()][i] ?? null,
  getItem: (k) => data.get(k) ?? null,
  setItem: (k, v) => { data.set(k, String(v)); },
  removeItem: (k) => { data.delete(k); },
};

export const LINES = [
  'El perro corre por la calle grande', 'Mi hermana compra pan cada mañana',
  'Nosotros comemos arroz con pollo', 'La ventana queda abierta toda la noche',
  'El tren sale temprano del pueblo', 'Tu amigo escribe cartas muy largas',
  'Los niños juegan en el parque verde', 'Quiero beber agua fresca del río',
];
export const lyrics = () => ({ synced: true, offset: 0, lines: LINES.map((text, i) => ({ t: 10 + i * 4, text, tr: `Zeile ${i}` })) });
