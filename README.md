# Tamagotchi Elon Man 2.3.2

Un petit jeu web où tu prends soin d'**Elon Man**, le robot de bureau du projet
[elon-man](https://github.com/passcool17/elon-man) (MIT). Version web seulement, **aucun matériel requis**.
Pensé d'abord pour téléphone (portrait, Samsung S20 FE), interface en français québécois.

**Jouer (v2.3.2) :** https://passcool17.github.io/tamagotchi-elon-man/
**Prototype v1 figé :** https://passcool17.github.io/tamagotchi-elon-man-v1/ (dépôt `passcool17/tamagotchi-elon-man-v1`)  
**Prototype v2.0.1 figé :** https://passcool17.github.io/tamagotchi-elon-man-v2/ (dépôt `passcool17/tamagotchi-elon-man-v2`)  
**Prototype v2.1 figé :** https://passcool17.github.io/tamagotchi-elon-man-v2-1/ (dépôt `passcool17/tamagotchi-elon-man-v2-1`)  
**Prototype v2.2 figé :** https://passcool17.github.io/tamagotchi-elon-man-v2-2/ (dépôt `passcool17/tamagotchi-elon-man-v2-2`)

## Quoi de neuf en 2.3.2
- La grille du ventre reprend la **P01 print-v3** : 11 fentes verticales de 2,0 mm au pas de 3,6, dans une ellipse de 44 × 27 mm, centrée à z 145 (monde), soit 109 mm au-dessus du bas du corps, à la place de l'ancien V. Les bouts des fentes sont en pointe 45°, comme le CAD (`elonman_v3.py`). Un léger chanfrein (ombre et lèvre) donne de la profondeur en 2D. Quand Elon parle, un halo sarcelle **C2 Via** (`#14C9A8`) s'allume dans les fentes, avec deux anneaux elliptiques — cet effet n'existe que dans le simulateur.
- Cache du service worker `tem-2.3.2`.

## Quoi de neuf en 2.3.1
- Le grand V orange (les 2 chevrons du ventre) est retiré. La grille du haut-parleur (MAX98357A + 3 W, 46 mm) est maintenant à sa place, au centre de l'ancien V, à 100 mm du bas du corps. Elle pulse toujours quand Elon parle. Le CAD print-v2 n'a pas encore cette grille : la coque imprimée suivra plus tard.
- Cache du service worker `tem-2.3.1`.

## Quoi de neuf en 2.3
- **Veille par présence (simulation).** Le vrai plan : radar LD2410C (sortie OUT) → ESP32-S3 ; sans présence pendant N secondes, les 3 écrans OLED se ferment et s'éteignent ; à l'arrivée, l'ESP32-S3 réveille le mini PC en clavier USB HID. Ici, tout est simulé avec **un bouton** : « Je sors de la pièce » lance le compte à rebours, et après le délai (60 s par défaut, touche la pastille RADAR pour changer : 15 s, 30 s, 60 s, 3 min, 10 min) Elon s'endort : yeux fermés, écrans atténués, voile sombre, aucune voix, boutons de soins désactivés. Le bouton devient « J'entre dans la pièce » (= déclencheur du radar) : animation de réveil + voix « salut ».
- **Ligne d'état du radar** : « RADAR : présence / personne », avec le compte à rebours (« dodo dans 42 s »). Le délai est mémorisé (préférence `presence.timeoutMs`). L'état de veille n'est pas sauvegardé, et les stats continuent de baisser pendant la veille (la veille d'écran n'est pas le sommeil du jeu).
- **Haut-parleur dans le corps** (MAX98357A + haut-parleur 3 W) : grille percée dessinée sur le corps, sous les chevrons, et pas dans la tête. Quand une voix ou une réplique joue, la grille s'allume (trous, anneaux) : la voix sort « du corps ». **Position inventée** : le CAD print-v2 n'a pas encore de grille ni de logement de haut-parleur.
- Nouveaux textes dans `src/strings.js` (anglais d'abord, puis français, mêmes clés). `?lang=en` met ces nouveaux textes en anglais. Le reste du jeu reste en français.
- Cache du service worker `tem-2.3`.

## Quoi de neuf en 2.2
- Le robot est dessiné **à l'échelle du robot final print-v2** (`hardware/print-v2`, `dimensions.md`) : 338,6 mm de haut, tête 130 mm
  coupée à plat, grande plaque grise elliptique 105,5 × 68,85, yeux à 28,6 mm d'entraxe (18,5 × 7,8), bouche 17,2 × 4,4,
  cou noir avec plateau Ø80 et 2 SG90 bleus, socle noir à fentes. PLA rouge, chevrons orange, PETG noir et gris.
- Rendu plus soigné : dégradés, lumière douce, ombres de contact. Soins, sauvegarde, musique, voix, cerveau et Parler inchangés.

## Quoi de neuf en 2.1
- Le robot reprend **exactement les formes du projet elon-man d'origine** (`elonman.scad`) : tête presque sphérique, fente caméra,
  lunette grise, corps conique à chevrons dorés, socle noir, joug en U.
- **Plaque de visage à découpes** (choix de Pascal) : yeux en ellipse et bouche en sourire, les 3 OLED 128x64 derrière.
  Contours imprimables en mm : `docs/cutouts-face-plate.svg` (pour Impression 3D).
- La tête tourne (pan ±90), hoche (±12) et roule (±10) comme avant ; soins, sauvegarde, musique, voix et cerveau inchangés.

## Quoi de neuf en 2.0

- **Réplique 2D du vrai robot** (d'après `hardware/print-v1`) : socle noir, corps rouge avec 2 chevrons orange, plateau pan noir,
  colonne + cardan, 2 servos SG90 bleus avec palonniers et **tiges de poussée visibles**, plaque en X, tête rouge en dôme,
  plaque grise et **3 écrans OLED** (2 yeux montés de côté + bouche).
- **Les 3 écrans** imitent des ELEGOO 0,96" SSD1306 : 128x64, 1 bit, matrice de pixels visible. Visages : content, neutre, faim,
  sommeil, triste, ennuyé, sale, endormi, manger, jouer, se laver, **parler**, réfléchir.
- **La tête bouge comme les servos** : pan MG996R ±90°, hochement ±12° (les 2 tiges ensemble), roulis ±10° (une tige monte, l'autre descend).
  Mouvement « servo » (accélération, vitesse max, freinage, sans dépassement). La base et le corps ne bougent jamais.
  Il réagit aux soins, au toucher, quand il parle, et quand une réplique vocale joue.
- **Bouton Parler** : bulles de réponses rapides + champ texte.
  - **Démo** (par défaut) : réponses scriptées en français québécois, hors ligne, aucune clé.
  - **Passerelle PC** (optionnel) : adresse HTTPS du PC Ubuntu de Pascal dans « Cerveau ». Si elle ne répond pas (5 s), retour automatique
    en démo. Le mode actif est affiché en haut (DÉMO / PC ✓ / PC ✗ → DÉMO) et sous chaque réponse.
- Sauvegarde reprise de la v1 automatiquement (`tem.save.v1` → `tem.save.v2`), musique, 14 voix et boutons muet / voix conservés.

Détails : voir [GAME.md](GAME.md).

## Lancer en local

```bash
npm test          # tests Node : logique, OLED, servos, cerveau démo, passerelle (fetch simulé), migration, service worker
npm run serve     # puis ouvrir http://localhost:8080
```

Pas de build : modules ES ; Phaser 3.90 et Motion 14 sont fournis dans `vendor/`.

## Structure du code

```
index.html               page, polices locales, styles du panneau « Parler »
src/logic.js             ÉTAT PUR : stats, déclin, actions, humeur, rattrapage hors ligne (inchangé depuis la v1)
src/oled.js              VISAGE PUR : 3 framebuffers 1 bit 128x64 (yeux + bouche, tous à l'horizontale) + export SSD1306
src/faceplate.js         PLAQUE PURE : découpes yeux/bouche en mm (= docs/cutouts-face-plate.svg) + masques 128x64
src/servo.js             TÊTE PURE : modèle servo pan/hochement/roulis, mixage des tiges, gestes
src/brain/demo.js        CERVEAU DÉMO PUR : réponses scriptées (québécois)
src/brain/gateway.js     passerelle PC : fetch + délai + validation + retour démo
src/presence.js          PRÉSENCE PURE (v2.3) : radar simulé, compte à rebours, veille ; sans DOM ni Phaser, pensée pour être portée sur l'ESP32
src/strings.js           textes v2.3 en anglais + français (mêmes clés)
src/storage.js           localStorage (clés v2 + migration v1 + délai de veille)
src/audio.js, voice.js   musique en boucle, bips, 14 voix (inchangés)
src/ui/robot.js          robot d'après elonman.scad + plaque percée + joug en U + grille P01 print-v3 (11 fentes, 44×27 mm) à la place du V
src/ui/chat.js           panneau « Parler » (DOM, animé avec Motion)
src/scenes/GameScene.js  colle tout dans Phaser
tests/                   node --test
```

## Présence et haut-parleur -> vrai robot (v2.3)
| Simulation web | Vrai robot (prévu) |
|---|---|
| `radarOut(p, level, now)` | `digitalRead(RADAR_OUT_PIN)` (LD2410C OUT) dans la boucle de l'ESP32-S3 |
| `step(p, now)` | tick de la boucle : après `timeoutMs` sans présence → événement `sleep` |
| événement `sleep` | yeux fermés puis écrans OLED éteints, aucun son |
| événement `wake` | animation de réveil, voix « salut », et l'ESP32-S3 envoie le réveil USB HID au mini PC |
| haut-parleur : grille P01, 11 fentes 44×27 mm à z 145 | MAX98357A (I2S) + HP XINGQUAN 7030 derrière la grille P01 (print-v3) |

`src/presence.js` est pur : pas d'horloge interne, le temps est passé en paramètre, les états ne sont jamais modifiés. La logique se porte donc ligne à ligne en C++.

## Écrans OLED -> vrai robot (ESP32-S3, 3 x SSD1306)

```js
import { renderFace, toSSD1306 } from './src/oled.js';
const p = renderFace({ mood: 'happy', t: performance.now(), look: { x: 0, y: 0 }, talk: 0 });
const left = toSSD1306(p.eyeL), right = toSSD1306(p.eyeR), mouth = toSSD1306(p.mouth); // 3 x Uint8Array(1024)
```

| Élément | Valeur |
|---|---|
| Écran | 128x64, 1 bit, format GDDRAM SSD1306 : 8 pages x 128 colonnes, bit 0 = ligne du haut (même tampon qu'Adafruit_SSD1306) |
| Yeux et bouche | 128x64 paysage, les 3 écrans sont montés à l'horizontale (comme le firmware, `setRotation(0)`). `toSSD1306` n'applique aucune rotation |
| Bouche | paysage 128x64 |
| Paramètres | `mood` (`OLED_MOODS`), `t` (ms), `look` {x,y} de -1 à 1, `talk` 0 à 1 (ouverture de la bouche) |
| Firmware | `firmware/elonman_body/config.h` : yeux 0x3C/0x3D sur I2C0, bouche 0x3C sur I2C1 |

## Passerelle PC (mode optionnel)

La page est servie en **HTTPS** par GitHub Pages ; elle ne peut appeler qu'une adresse **HTTPS** avec un certificat valide qui autorise CORS.
Le démon `elonman` actuel (`127.0.0.1:8765/cmd`) n'écoute qu'en local, n'a pas de CORS et n'a pas de route de discussion :
il faut un petit **pont HTTP** sur le PC, derrière un tunnel.

**Routes attendues** (JSON, `Content-Type: application/json`) :

| Requête | Réponse |
|---|---|
| `POST /chat` `{"text":"Salut","lang":"fr-CA","pet":{"mood":"happy","food":80,"fun":80,"energy":90,"sleep":90,"clean":90,"sleeping":false}}` | `200 {"reply":"Allo!","mood":"happy","gesture":"yes","look":{"pan":30,"nod":5,"tilt":0}}` (`mood`, `gesture`, `look` facultatifs) |
| `POST /cmd` `{"cmd":"ping"}` (bouton « Tester ») | `200 {"ok":true}` (même forme que le démon) |

- `mood` : `happy, idle, hungry, sleepy, sad, bored, dirty, sleeping, thinking, talking`.
- `gesture` : `yes, no, curious, look, happy, play, clean, eat`. `look` est borné à pan ±90, nod ±12, tilt ±10.
- La réponse est coupée à 280 caractères. Délai max 5 s, sinon mode démo.

**CORS** sur les 2 routes, y compris la pré-requête `OPTIONS` (réponse 204) :

```
Access-Control-Allow-Origin: https://passcool17.github.io
Access-Control-Allow-Methods: POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
Access-Control-Max-Age: 600
Vary: Origin
Access-Control-Allow-Private-Network: true     (seulement si l'adresse est privée / LAN, voir plus bas)
```

**HTTPS** : un tunnel qui fournit un vrai certificat, par exemple
`tailscale serve --bg --https=443 http://127.0.0.1:8787` (adresse `https://<pc>.<tailnet>.ts.net`, visible seulement par les appareils du tailnet :
le téléphone doit avoir Tailscale), ou `cloudflared tunnel` avec un nom de domaine (+ Cloudflare Access pour filtrer).
`tailscale funnel` rend l'adresse publique : à éviter sans authentification.

**Aucune clé dans la page.** Le jeu n'envoie jamais d'en-tête secret ni de cookie (`credentials: 'omit'`). Le contrôle d'accès vient du tunnel
(tailnet ou Cloudflare Access), et le pont garde ses clés (xAI, etc.) côté PC. Une adresse `http://` (sauf localhost) est refusée.

**Réseau local / Private Network Access** : Chrome bloque de plus en plus les appels d'un site public vers une IP privée (192.168.x, 10.x)
ou `localhost`. Une IP de LAN en `http://` est de toute façon bloquée (contenu mixte). Si le pont répond sur une adresse privée en HTTPS,
il doit répondre à la pré-requête avec `Access-Control-Allow-Private-Network: true`, et Chrome peut demander une permission.
Le plus simple : passer par le nom `*.ts.net` de Tailscale ou un domaine Cloudflare.

## Crédits et licences

- Jeu : MIT, © PC17.
- Robot (forme, couleurs, mécanisme du cou, 3 OLED, servos, mixage des tiges) : d'après [passcool17/elon-man](https://github.com/passcool17/elon-man)
  (`hardware/print-v1`, `firmware/elonman_body`, `core/elonman/daemon.py`), licence MIT.
- Style du panneau « Parler » (fond sombre, accent cyan, Chakra Petch / JetBrains Mono) inspiré de *La mallette de l'Entité* (projet PC17) ;
  aucune ligne de code reprise, seulement les idées de palette et les polices (OFL).
- Musique : Suno, *Tamagotchi Elon Man - Robot Pet Loop*, générée pour Pascal (25 nov. 2026).
- Voix : ElevenLabs, Philippine Dynamique Acting Voice, modèle `eleven_v4`, générées pour Pascal (25 nov. 2026).
- [Phaser](https://phaser.io) 3.90.0, MIT ; [Motion](https://motion.dev) 14.14.0, MIT (`vendor/`).
- Polices : Press Start 2P, Rubik, Chakra Petch, JetBrains Mono : SIL OFL 1.1, servies localement.
