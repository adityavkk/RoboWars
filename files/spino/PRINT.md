# SPINO-SNAPPER: print set (AD5X, 0.2 mm)

There are 8 printed pieces. Every STL is already in its print orientation, sitting on the bed.

For each multicolor part, load the main STL and its `_accent` STLs together as **one multi-part object**: in Orca, add the accents with "Add part" so they keep their shared coordinates. Then give each part its filament.

The filaments loaded in the AD5X are **GREEN**, **RED**, **BLACK** and **WHITE**.

| part | STL files | filament slot(s) | qty | orientation on the bed | grams | est. time |
|---|---|---|---|---|---|---|
| drive pod (v2) | `drive_pod.stl` | BLACK | 1 | as exported, floor plate down | 16 | 1.4 h |
| wheel adapter (v2) | `wheel_adapter.stl` | BLACK | **2** | as exported, horn disc down | 2 ea | 0.2 h ea |
| hinge frame (v2) | `hinge_frame.stl` | BLACK | 1 | as exported, base down | 12 | 1.0 h |
| clamp bracket (v2) | `clamp_bracket.stl` | BLACK | 1 | as exported, lying on its plate | 12 | 1.0 h |
| lower jaw | `A_lower_jaw.stl` + `A_lower_jaw_white_accent.stl` + `A_lower_jaw_black_accent.stl` | GREEN main, WHITE teeth/rivets/hazard bars, BLACK hazard bars | 1 | **top face down** (hazard band on the bed), ears and ribs up, like the v2 dozer blade | 32 | 2.4 h (18 swaps) |
| head / upper jaw | `A_upper_jaw.stl` + `A_upper_jaw_white_accent.stl` + `A_upper_jaw_black_accent.stl` | GREEN main, WHITE teeth/eye/glint, BLACK pupil/nostril | 1 | lying on its **left** face; horn pocket, eye, brow and nostril bump face up | 36 | 3.5 h (68 swaps) |
| sail | `sail.stl` + `sail_white_accent.stl` + `sail_black_accent.stl` | RED main, WHITE spines/knobs/rivets/hazard bars, BLACK hazard bars | 1 | flat on its **outer** (left) face; glue pad, bearing ring and the raised rear knobs face up; tabs lie flat | 25 | 2.4 h (45 swaps) |

How the estimates were made:
- **Grams** = solid cm3 x 1.24 x 0.55, accents included.
- **Total plastic** is about 137 g.
  - GREEN: about 65 g.
  - BLACK: about 47 g.
  - RED: about 16 g.
  - WHITE: about 9 g.
  - Purge comes on top of this.
- **Time** = grams / 12 g/h for the small structural parts, or / 15 g/h for the jaws and sail, plus 1 min per color swap.
- **Color swaps** are the sum, over all 0.2 mm layers, of (colors in the layer - 1), counted from the STLs. The total is about 131 swaps.
- **Purge** is about 0.4 g per swap, so roughly 50 g in all, if "flush into infill" is on. Treat the swap time and purge figures as assumptions; check them against the slicer.

**Suggested beds (total about 12 h):**
1. All 5 BLACK structural pieces on one plate: about 44 g, 3.7 h, no swaps.
2. Head: 3.5 h.
3. Lower jaw: 2.4 h.
4. Sail: 2.4 h.

Print the head first. It is the longest print, and it has to fit the snap servo horn.

## Slicer settings
- PLA, 0.2 mm layers, 3 walls, 15 % gyroid infill (12 % is fine for the head), **no supports**, no brim.
- On the head, the eye, brow, nostril and snout ridge are a raised relief only 2 to 3 mm proud. Print them on top, as exported.
- On the sail, the glue pad, the bearing ring and the 4 rear bone knobs stand up from the flat bed face. Its 2 tabs lie flat in the same plane.
- The lower jaw's ear overhang is the same as on the v2 dozer blade, which printed fine.
- Fast option: to skip almost all swaps, print each part in its main color only and paint the teeth, eyes and stripes with paint pens.

## Hardware
- 1x M3 x 30 bolt and nylock nut for the lower-jaw pivot: through the jaw's outer ear and the hinge frame's pivot ear, on the bot's RIGHT side. The DS3218 horn goes in the inner ear next to the servo, on the bot's left.
- The servo bag screws: 4 into each horn pocket, plus the horn center screws.
- Hot glue: 2 sail tabs and the full-length glue pad on the lid, the hinge frame, the drive pod and the clamp bracket.

## Fit checks before gluing the sail
1. **Head on the horn.** Screw the head to the snap horn, with the nose up when SwB is up. The horn center screw goes in through the 8 mm hole in the head's left face.
2. **Sail onto the lid.** Drop the sail's 2 tabs into the lid slits. Each slit is 12.6 x 3.6 mm, at x 9.7 to 22.3 and x 39.7 to 52.3 from the rear wall, and 15.5 to 19.1 mm left of the centerline.
3. **Bearing ring.** The sail's raised bearing ring must sit 0.3 mm off the head's flat hub, with the 10 mm hole lined up on the horn screw. A business card should just slide between them.
4. **Glue.** Swing the head by hand through its full range. Then hot-glue the tabs from underneath and run glue along the pad.
