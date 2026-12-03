# Dino Ladder

A dinosaur astronaut flies from Earth to a distant Star. Rockets zoom you
forward, black holes drag you back, and you must land on the Star exactly.

Snakes and Ladders, in a space suit, in your browser.

## Play

```bash
npm install
npm run dev
```

Open the address it prints. The first screen is a shelf of games; tap **Dino
Ladder** to open it, and the browser back button brings you back to the shelf.
The game starts with one card per player count, 2 to 6; the selected card turns
mint, and **Pick dinos** continues. Players then pick in seat order: the current
choice gets a mint outline and the button reads **Lock in {Dino}**; a taken dino
dims and carries a TAKEN badge, and the progress reads "Player N of M". Then the
roll-off decides who begins — everyone rolls once, anyone who ties rolls again,
and the highest roll goes first. Tap **Start** and play.

The dice always shows a face, starting at 1, and tumbles while it rolls. Every
dino waits in the launch bay until its first roll moves it onto the board, and
the turn strip lists every player with their dino and square. When someone wins,
a dialog leads with their dino and name, shows "Earth to Star in N rolls", and
offers **Play again** (same dinos, new roll-off) and **Change dinos** (back to the
picker for the same number of players).

Two to six players take turns on one device. The six dinos are Rex, Stego,
Trike, Long, Ptero and Anky; each player picks one, and that dino is their token,
their name and their colour.

## Board rules

- The turn order comes from the roll-off, not from the seat order: everyone rolls once, a tie group rolls again among itself, and a group that re-rolls keeps the place its first number earned.
- Earth holds one rocket, starting on 2 to 10, and no black hole. Nothing ever lands back on the first ten squares.
- The Asteroid Belt and Neptune trade one trap each way: a rocket from 31–40 up to 71–80, and a hole from 71–80 back down to 31–40. Only that pair may jump more than 20 squares, up to 49.
- The rocket out of the Belt starts above the square the Neptune hole drops you on.
- Two rockets never sit on neighbouring squares, and neither do two holes. A rocket may neighbour a hole.
- Nine rockets and nine holes in all: every leg except Earth and the Star holds two or three traps, always both kinds, and rockets lift at least as far as holes drag back.

## Build

```bash
npm run build      # static files in dist/
npm run preview    # serve the built files locally
```

The output is plain static files, so it can be served from anywhere. No
server code, no runtime dependencies.

## Docker

```bash
make up
```

Then open `http://localhost:8080`. `make down` stops it. `make logs` follows the
container log, `make test` runs the tests.

## The rules

Unchanged from the original terminal version:

- Roll 1–6 and advance that many squares.
- A rocket lifts you forward, a black hole drags you back.
- You must land on the Star exactly. Overshooting bounces you back by the
  remainder, and that bounce never triggers a rocket or black hole.
- Square 1 is bottom-left, square 100 closes the top row.

The board itself is not fixed: every game draws nine rockets and nine holes at
random, never on the start or the Star.

## Change the art

The six dinos are the only pictures the new UI uses that also ship as files,
under `public/assets/dinos/`. The running UI does not load them: it uses inline
copies in `src/ui/dinoArt.ts`, so the tokens can be ringed and sized as SVG.
To change a dino, edit the SVG in `public/assets/dinos/` and put the same markup
in `src/ui/dinoArt.ts` (or regenerate that file); replacing the file alone leaves
the screen unchanged. `public/assets/README.md` lists each 72×72 file and the
room a replacement should keep.

The rest of the board is code, not files: tile terrain is generated in
`src/ui/terrain.ts`, the pads, ships, holes and dust are inline in
`src/ui/boardArt.ts`, and the space backdrop is in `src/ui/sky.ts`. Change those
files to change the board. The old grounds, sky and board-mark files stay in
`public/assets/` and its manifest for the asset tests, but the board no longer
reads them.

## How it works

`src/game/` holds the rules — pure TypeScript, no DOM, no browser API, and no
imports from anywhere else. It is tested on its own. Where a square sits on the
grid, and which way the track leaves it, is drawing code instead: `cellGridPos`
in `src/ui/board.ts` and `squareCentre` in `src/ui/links.ts` encode the same
serpentine, one for the css grid and one for the link layer. The roll-off is a
rule too: `src/game/startOrder.ts` takes the dice as a function, so its tests
replay a scripted throw instead of waiting for luck.

The shelf is a registry, not a cage: `src/games.ts` lists every game with its
key, title, tile picture and entry function, `src/router.ts` maps the hash to a
key in that list, and `#/` is home. A second game is one entry plus its own
module; the router and the home screen never change.

`src/ui/` draws. The board is generated, not assembled from pictures: tile
terrain comes from `src/ui/terrain.ts` (five variants per leg), the pads, ships,
holes and dust from `src/ui/boardArt.ts`, and the space backdrop from
`src/ui/sky.ts` (one composition per breakpoint). The six dinos are inline
copies in `src/ui/dinoArt.ts`, drawn by the picker, chips, launch bay, tokens and
victory card. `public/assets/manifest.json` still lists the dinos, grounds, sky
objects and board marks for `src/ui/assets.ts`; the sky objects are the only ones
the shell loads.

Each square paints one of the leg's terrain variants — Mars red across squares
41 to 50 — and its number sits in a layer above the trails, marks and tokens, in
a pill tinted to the leg. Trap and token squares keep their number; the Star's
100 badge moves to the corner so the star face reads. The trails are one SVG
layer above the squares: `linkPath` curves between two square centres. The pair
the last move used carries `data-live="true"` and draws at full strength, with
the rocket trail flowing, the hole breathing and dust on the landing.

The dinosaurs ride inline avatars ringed in their species colour, in an overlay
layer above the grid, and move with `transform`. That is what lets the current
player stay full size while other players on the same square shrink to dots. The
mute icon is still inline SVG from `src/ui/icons.ts`.

```bash
npm test      # rules, state and animation paths — no browser needed
```

## The terminal version

The original TUI lives in git history and on the `tui` branch. It is not
maintained; the rules here are the reference now.

## Published

The image is published to `ghcr.io/herdanis/the-flying-cat`, and the game is
played at <https://game.haydn.web.id>.
