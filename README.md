# Coccodè! Fuga dai dinosauri

Una gallina dormiva beata nel pollaio e si sveglia nel Giurassico. Salva le uova e salvati la pelle!

**Gioca:** https://lorenzomurru-prog.github.io/Coccode/

![Anteprima](anteprima.jpg)

## Modalità

- **Avventura:** sei livelli da sbloccare, fino a tre stelle ciascuno
- **Fuga infinita:** zone generate, sempre più difficili
- **Sfida del giorno:** un percorso nuovo ogni giorno, uguale per tutti
- **La vendetta:** gallina gigante, scappano loro

Tre difficoltà: Pulcino, Gallina, Gallo.

## Sorprese lungo la strada

- **Rapimento:** se uno pterodattilo ti prende, beccalo a tempo e atterra in groppa
- **Triceratopo con la sella:** salici e sfonda tutto
- **Duello con il T-Rex:** nei livelli 5 e 6, attiralo sotto i meteoriti
- **Guardaroba:** cinque cappelli da sbloccare con le stelle

## Comandi

| | Telefono | Computer |
|---|---|---|
| Spostarsi | trascina il dito | frecce o A/D |
| Saltare | tocca | spazio |
| Svolazzare | scorri in su e tieni premuto | tieni premuto spazio |

## Modificare il gioco

Il gioco è in `index.html`, senza passaggi di compilazione: GitHub Pages lo serve così com'è.

- `LIVELLI`: i livelli. Per aggiungerne uno basta una riga (zone, lunghezza, difficoltà, pericoli)
- `TEMI` e `VEG`: luci, colori e vegetazione di ogni zona
- `REG` e `DIFF`: velocità, salto, difficoltà

I modelli scolpiti di gallina, T-Rex, raptor e pterodattilo sono in `modelli.json`, con le texture `h.jpg`, `t.jpg`, `r.jpg`, `c.jpg` e `p.jpg`; effetti e musiche sono in `suoni/`. Se non si caricano, il gioco usa le versioni generate dal codice.

Per provarlo sul computer serve un piccolo server locale, per esempio `python3 -m http.server`.

I progressi restano nel browser di chi gioca.

Grafica 3D con [Three.js](https://threejs.org) (licenza MIT), caricato da jsDelivr. Modelli di gallina, T-Rex, raptor e pterodattilo, effetti sonori e musiche generati con Higgsfield, scheletro e animazioni scritti per il gioco.

## Installarlo sul telefono

Apri il gioco e tocca **Scarica l'app**. Dopo la prima apertura funziona anche senza rete. `sw.js` contiene la lista dei file e una versione calcolata dal loro contenuto: va rigenerato quando cambia un file.
