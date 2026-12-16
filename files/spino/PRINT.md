# SPINO-SNAPPER: print set (AD5X, 0.2 mm)

There are 10 printed pieces. The sliced plates in `../3mf/` (see `../SLICING.md`) supersede the times and beds below. Every STL is already in its print orientation, sitting on the bed.

For each multicolor part, load the main STL and its `_accent` STLs together as **one multi-part object**: in Orca, add the accents with "Add part" so they keep their shared coordinates. Then give each part its filament.

The filaments loaded in the AD5X are **GREEN**, **RED**, **BLACK** and **WHITE**.

| part | STL files | filament slot(s) | qty | orientation on the bed | grams | est. time |
|---|---|---|---|---|---|---|
| drive pod (2.2 mm tab pilots) | `drive_pod.stl` | BLACK | 1 | as exported, floor plate down | 16 | 1.4 h |
| wheel adapter (tolerant horn pocket) | `wheel_adapter.stl` | BLACK | **2** | as exported, horn pocket down | 2 ea | 0.2 h ea |
| hinge frame (pivot ear fixed, 2.2 mm tab pilots) | `hinge_frame.stl` | BLACK | 1 | as exported, base down | 13 | 1.1 h |
| clamp bracket (2.2 mm tab pilots) | `clamp_bracket.stl` | BLACK | 1 | as exported, lying on its plate | 12 | 1.0 h |
| skid button, 3.0 mm (2 notches) | `skid_button_H30.stl` | BLACK | **2** | as exported, flange down | 0.5 ea | 0.1 h ea |
| lower jaw | `A_lower_jaw.stl` + `A_lower_jaw_white_accent.stl` + `A_lower_jaw_black_accent.stl` | GREEN main, WHITE teeth/rivets/hazard bars, BLACK hazard bars | 1 | **top face down** (hazard band on the bed), ears and ribs up, like the v2 dozer blade | 33 | 2.5 h (18 swaps) |
| head / upper jaw | `A_upper_jaw.stl` + `A_upper_jaw_white_accent.stl` + `A_upper_jaw_black_accent.stl` | GREEN main, WHITE teeth/eye/glint, BLACK pupil/nostril | 1 | lying on its **left** face; horn pocket, eye, brow and nostril bump face up | 35 | 3.5 h (68 swaps) |
| sail | `sail.stl` + `sail_white_accent.stl` + `sail_black_accent.stl` | RED main, WHITE spines/knobs/rivets/hazard bars, BLACK hazard bars | 1 | flat on its **outer** (left) face; glue pad, bearing ring and the raised rear knobs face up; tabs lie flat | 25 | 2.4 h (45 swaps) |

How the estimates were made:
- **Grams** = solid cm3 x 1.24 x 0.55, accents included.
- **Total plastic** is about 141 g.
  - GREEN: about 66 g.
  - BLACK: about 50 g.
  - RED: about 16 g.
  - WHITE: about 9 g.
  - Purge comes on top of this.
- **Time** = grams / 12 g/h for the small structural parts, or / 15 g/h for the jaws and sail, plus 1 min per color swap.
- **Color swaps** are the sum, over all 0.2 mm layers, of (colors in the layer - 1), counted from the STLs. The total is about 131 swaps.
- **Purge** is about 0.4 g per swap, so roughly 50 g in all, if "flush into infill" is on. Treat the swap time and purge figures as assumptions; check them against the slicer.

**Beds:** use the sliced plates in `../3mf/`. SPINO's parts are on plate 01 (skid buttons, with the horn gauge), 03 (head and lower jaw), 04 (sail) and 05 (drive pod, hinge frame, clamp bracket, adapters).

**Horn pockets are tolerant:** 25.6 mm bore with 6 crush ribs (a 24 to 25.5 mm disc snaps in centered) and 8 radial screw slots from 7 to 9.5 mm out. Nothing to measure before printing. The jaw needs a disc of 24 to 25.5 mm, because it turns on the spline and the M3 bolt together; check it in the horn gauge (plate 01). The jaw's drive ear is now 8 mm thick, so the screws get 5.8 mm of bite.

The wheel adapter's horn pocket is on the bed side, so its roof is a short bridge. A little sag in the middle is normal; the screws pull the disc flat.

## Slicer settings
- PLA, 0.2 mm layers, 3 walls, 15 % gyroid infill (12 % is fine for the head), **no supports**, no brim.
- On the head, the eye, brow, nostril and snout ridge are a raised relief only 2 to 3 mm proud. Print them on top, as exported.
- On the sail, the glue pad, the bearing ring and the 4 rear bone knobs stand up from the flat bed face. Its 2 tabs lie flat in the same plane.
- The lower jaw's ear overhang is the same as on the v2 dozer blade, which printed fine.
- Fast option: to skip almost all swaps, print each part in its main color only and paint the teeth, eyes and stripes with paint pens.

## Hardware
- 1x M3 x 20 bolt and nylock nut for the lower-jaw pivot (16 mm also works): in from the outside through the jaw's outer ear, then the hinge frame's pivot ear, nut on the inside. This is on the bot's RIGHT side. The DS3218 horn goes in the inner ear next to the servo, on the bot's left.
- M2 self-tapping screws, bought separately (servo bags usually hold only tab screws and one center screw): 4 into each horn pocket's slots, each long enough to pass through the part and about 2 mm into the disc (about 8 mm on the jaw, 14 mm on the head, 6 mm on the wheel adapters) (all 4 on the DS3218 jaw, at least 2 opposite ones elsewhere), plus the horn center screws. The tab screws self-tap into the 2.2 mm pilots on the drive pod, hinge frame and clamp bracket; drill out to 2.4 mm only if one is too tight.
- 2 skid buttons: glue them under the floor, flat side to the foam and dome down, at the front corners (x 176, y +-50 from the rear wall and centerline). They sit 1 mm off the floor at rest and take the nose load during a lift.
- Hot glue: 2 sail tabs and the full-length glue pad on the lid, the hinge frame, the drive pod and the clamp bracket.
- 2 full-length craft sticks under the hinge frame, running fore-aft (about x 64 to 178): one under the cradle foot, one under the bolt ear. Glue the full length.

## Fit checks before gluing the sail
1. **Head on the horn.** Screw the head to the snap horn, with the nose up when SwB is up. The horn center screw goes in through the 8 mm hole in the head's left face.
2. **Sail onto the lid.** Drop the sail's 2 tabs into the lid slits. Each slit is 12.6 x 3.6 mm, at x 9.7 to 22.3 and x 39.7 to 52.3 from the rear wall, and 15.5 to 19.1 mm left of the centerline.
3. **Bearing ring.** The sail's raised bearing ring must sit 0.3 mm off the head's flat hub, with the 10 mm hole lined up on the horn screw. A business card should just slide between them.
4. **Glue.** Swing the head by hand through its full range. Then hot-glue the tabs from underneath and run glue along the pad.
