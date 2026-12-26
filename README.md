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

I modelli scolpiti di gallina, T-Rex e raptor sono in `modelli.json`, con le texture `h.jpg`, `t.jpg`, `r.jpg` e `c.jpg`. Se non si caricano, il gioco usa le versioni generate dal codice.

Per provarlo sul computer serve un piccolo server locale, per esempio `python3 -m http.server`.

I progressi restano nel browser di chi gioca.

Grafica 3D con [Three.js](https://threejs.org) (licenza MIT), caricato da jsDelivr. Modelli di gallina, T-Rex e raptor generati con Higgsfield, scheletro e animazioni scritti per il gioco.
