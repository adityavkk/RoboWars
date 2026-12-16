# ANKY-WRECKER print set (AD5X, 0.2 mm)

Filaments loaded: GREEN, RED, BLACK, WHITE. Default plan is one color per part, no swaps.
Every STL here is already on the bed in its print orientation and was re-checked as a closed manifold.

## Default print (one color per part)

| # | file | filament | qty | orientation | bbox mm (x y z) | g (each) | est. time (all qty) |
|---|---|---|---|---|---|---|---|
| 1 | `A_armor.stl` | RED | 1 | as exported: flat underside on the bed, dome up. No supports. | 190 x 190 x 48 | 154.2 | 10.3 h |
| 2 | `A_tail.stl` | RED | 1 | as exported: on its side, hazard-band face down, horn pocket up. | 144 x 143 x 12 | 34.5 | 2.9 h |
| 3 | `A_claw_L.stl` | GREEN | 1 | as exported: flat, horn pocket up. | 69 x 69 x 10 | 11.0 | 0.9 h |
| 4 | `A_claw_R.stl` | GREEN | 1 | as exported: flat, horn pocket up (mirror of L). | 70 x 68 x 10 | 11.0 | 0.9 h |
| 5 | `drive_pod.stl` | BLACK | 1 | as exported (v2 part; tab holes now 2.2 mm pilots). | 64 x 140 x 28 | 15.9 | 1.3 h |
| 6 | `wheel_adapter.stl` | BLACK | 2 | as exported: horn pocket down (tolerant pocket, screw slots). | 30 x 30 x 15 | 1.9 | 0.3 h |
| 7 | `skid_button_H35.stl` | BLACK | 2 | as exported: flange down. 1 rim notch = ANKY (3.5 mm). | 24 x 24 x 4 | 0.5 | 0.1 h |

Total: 231 g of filament, about 17 h of printing (rule of thumb: 15 g/h for the armor, 12 g/h for small parts; Orca's estimate wins).

Plates (one color each, no swaps):

1. RED: `A_armor.stl` alone (it fills the bed).
2. RED: `A_tail.stl`.
3. GREEN: `A_claw_L.stl` + `A_claw_R.stl`.
4. BLACK: `drive_pod.stl` + 2x `wheel_adapter.stl` + 2x `skid_button_H35.stl`.

## Slicer settings (Orca)

- **Armor:**
  - lightning infill 10 %, 3 walls, 5 top / 3 bottom;
  - add a box modifier with 40 % gyroid and 4 walls around each servo pocket (tail pocket at the hips, both claw pockets in the front fenders);
  - no supports.
  - The claw pockets have 2.2 mm pilot holes for the 4 servo-bag tab screws each.
- **Tail and claws:** 4 walls, 40 % gyroid. These are the weapons; make them stiff.
- **Drive pod and adapters:** v2 settings.
- **Horn pockets are tolerant:** 25.6 mm bore with 6 crush ribs (fits a 24 to 25.5 mm disc) and 8 radial screw slots from 7 to 9.5 mm radius. No measuring needed before printing. Check a horn in `horn_gauge.stl` (plate 01) first.
- **Skid buttons:** 2x `skid_button_H35` glued under the floor (flat side to the foam, dome down) at x 128, y +-50 (the front corners).

## Optional multicolor (accent split in `multicolor/`)

Load all files of one part together as a single multi-part object (Orca: select them, then `Assemble`; they share coordinates). Then set each part's filament.
To skip an accent, set it to the main color.
Bone (WHITE):
- spike tips, ram, beak, eye whites and the band's white stripes on the armor;
- the club knob on the tail;
- the claw tips and outer spikes.
BLACK: pupils, the band's black stripes and the rivets on the armor; the tail band stripes.

| part | files | layers | layers with 2+ colors | approx. filament swaps |
|---|---|---|---|---|
| A_armor | A_armor_red.stl (RED), A_armor_white.stl (WHITE), A_armor_black.stl (BLACK) | 240 | 207 | 307 |
| A_tail | A_tail_red.stl (RED), A_tail_white.stl (WHITE), A_tail_black.stl (BLACK) | 60 | 60 | 63 |
| A_claw_L | A_claw_L_green.stl (GREEN), A_claw_L_white.stl (WHITE) | 50 | 50 | 50 |
| A_claw_R | A_claw_R_green.stl (GREEN), A_claw_R_white.stl (WHITE) | 50 | 50 | 50 |

Cost assumptions: about 1 min and about 0.3 g of purge per swap. Orca's preview shows the real numbers.
- **Armor:** about 307 swaps, so roughly +5 h and 92 g of purge. Not recommended.
  - The eyes are raised and the knob tips stand proud, so a white paint pen gives the same look with zero swaps.
- **Tail club (cheap win):** about 63 swaps for a WHITE knob on a RED tail, roughly +1 h.
- **Claw tips:** about 50 swaps per claw. A paint pen works here too.
