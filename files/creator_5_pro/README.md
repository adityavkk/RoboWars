# Print the last parts on the Creator 5 Pro

This folder has the last six prints for the two robots. Open the `.3mf` files in your slicer. The black and white pieces are already separate in each file, so you choose the spool for each color and don't have to paint anything. The numbers show what to print first.

| Order | File | Why it has this place | Time | Black PLA | White PLA |
|---|---|---|---|---|---|
| 1 | [1_spino_flipper.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/1_spino_flipper.3mf) | SPINO has no lower jaw yet, and the lower jaw is its main weapon. | 2 h 20 min | 82 g | 2 g |
| 2 | [2_spino_head.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/2_spino_head.3mf) | SPINO has no head yet, so it can't bite. | 1 h 40 min | 36 g | 2 g |
| 3 | [3_anky_claws.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/3_anky_claws.3mf) | ANKY has no claws yet, but it can already fight with its tail. | 1 h 30 min | 30 g | 2 g |
| 4 | [4_spino_sail.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/4_spino_sail.3mf) | The printed sail works, but its white dots fall off. In this file each dot sits on a wide black base. | 1 h 40 min | 41 g | 10 g |
| 5 | [5_anky_tail.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/5_anky_tail.3mf) | The printed tail works. This one only changes the colors. | 2 h | 37 g | 9 g |
| 6 | [6_anky_body.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/6_anky_body.3mf) | The green body works. This one only changes the colors, and it takes the longest. | 7 h | 180 g | 13 g |

The times are from Flash Studio with its standard profile for this printer. Allow about 25% more. If you want to start with the easiest print, print the claws first.

## Open a file in Flash Studio

1. Download the `.3mf` file and drag it into Flash Studio.
2. If Flash Studio asks how to open the file, choose **Open as project**. If a message says that it is loading geometry data only, press **OK**. Your printer, filament and process profiles stay as they are.
3. In the object list, open the arrow next to the part. You see one row named BLACK and one row named WHITE. The number on each row is the filament slot. The files use slot 3 for black and slot 2 for white. To use another spool, click the number and choose a different slot.
4. Press **Slice plate** and check the preview. You should see both colors. On the flipper, you should also see supports under the two round ears.
5. Press **Print**.

Don't choose **Import geometry only**. It keeps the colors, but it removes the settings in the next section.

These files were sliced and checked in Flash Studio, but they haven't been printed yet. Watch the first layer. Stop the print if an edge lifts, if plastic curls up, or if a head hits the part.

## Settings that come with each part

Each part brings the settings it needs to be strong. Everything else comes from your own profile. Use 0.2 mm layers.

| Part | Walls | Infill | Other settings |
|---|---|---|---|
| Flipper | 4 | 100% | 8 mm brim, supports under the ears, and 0.15 mm layers in the lower part |
| Head | 4 | 25% gyroid | 6 mm brim |
| Claws | 4 | 40% gyroid | 8 mm brim |
| Sail | 4 | 100% | 6 mm brim |
| Tail | 4 | 40% gyroid | 8 mm brim |
| Body | 4 | 10% lightning, and 40% gyroid around the three servo pockets | small brim at the corners |

## Before the first print

1. Wash the build plate with dish soap, dry it, and put it in the printer.
2. Run **Control > Calibrate > Leveling**.
3. Take the build plate out, and then run **Control > Calibrate > Extruder Offset Calibration**. This lines up the heads, so that the two colors meet. It takes 15 to 20 minutes. Put the plate back when it's finished.
4. Open the front door and take the top cover off, because PLA needs cool air.

## After a print

1. Let the plate cool. Take the plate out, and bend it to release the part.
2. Cut off the thin brim around the part, and throw away the small block printed next to it.
3. On the flipper, snap off the two support blocks under the round ears.
4. On the body, a thin skin covers the screw holes in the two claw pockets. Push the screws through the skin.

## Other files in this folder

- `already_sliced` has the same six parts ready to print from a USB stick, without a slicer. On the printer, match white to white and black to black.
- `stl_one_color` has one STL file for each print. An STL file can't hold colors or separate pieces, so a part made from it comes out in one color.

Don't print these parts from the other folders in this repo. Those files were sliced for the old printer, and the lower jaw there doesn't have the new ribs that make the flipper stronger.
