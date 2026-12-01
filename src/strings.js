// strings.js — texts of the v2.3 presence and speaker features. English first (skill anglais-puis-francais),
// French second with the SAME keys (Québec, tutoiement). Older texts are still in logic.js / brain/demo.js (French only).
export const EN = {
  radarPresent: 'RADAR: presence',
  radarNone: 'RADAR: no presence',
  lineDelay: 'sleep delay {d} (tap)',
  lineCountdown: 'asleep in {s} · delay {d}',
  lineStandby: 'asleep · delay {d}',
  btnEnter: 'I walk into the room',
  btnLeave: 'I leave the room',
  standbyHint: 'Zzz… nobody in the room',
  msgStandby: 'Nobody here… I fall asleep.',
  msgLeft: 'Radar: the room is empty.',
  msgArrive: 'Radar: presence detected.',
  msgWake: 'Hi! You are back.',
  msgDelay: 'Sleep delay: {d}',
  speaker: 'Speaker (planned): MAX98357A + 3 W, in the body',
};
export const FR = {
  radarPresent: 'RADAR : présence',
  radarNone: 'RADAR : personne',
  lineDelay: 'délai de veille {d} (touche)',
  lineCountdown: 'dodo dans {s} · délai {d}',
  lineStandby: 'en veille · délai {d}',
  btnEnter: "J'entre dans la pièce",
  btnLeave: 'Je sors de la pièce',
  standbyHint: 'Zzz… personne dans la pièce',
  msgStandby: 'Personne ici… je m’endors.',
  msgLeft: 'Radar : la pièce est vide.',
  msgArrive: 'Radar : présence détectée.',
  msgWake: 'Salut! Te revoilà.',
  msgDelay: 'Délai de veille : {d}',
  speaker: 'Haut-parleur (prévu) : MAX98357A + 3 W, dans le corps',
};
export const LANGS = { en: EN, fr: FR };

export function getLang(search = (typeof location !== 'undefined' ? location.search : '')) {
  const q = new URLSearchParams(search).get('lang');
  return q === 'en' ? 'en' : 'fr';
}

export function t(key, vars = {}, lang = getLang()) {
  const s = (LANGS[lang] || FR)[key] ?? EN[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`));
}
