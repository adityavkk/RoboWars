# Print the last parts on the Creator 5 Pro

This folder has everything for the prints that are left: ANKY's claws, SPINO's head, SPINO's flipper (its lower jaw), and a new black and white body for ANKY. The printer needs only the four `.gcode.3mf` files. The parts are black, and the white teeth, spike tips, eyes and stripes are printed in.

| Order | File to print | Part | Slicer time | Black PLA | White PLA |
|---|---|---|---|---|---|
| 1 | [1_anky_claws_BLACK_WHITE.gcode.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/1_anky_claws_BLACK_WHITE.gcode.3mf) | both ANKY claws | 1 h 22 min | 30 g | 2 g |
| 2 | [2_spino_head_BLACK_WHITE.gcode.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/2_spino_head_BLACK_WHITE.gcode.3mf) | SPINO head | 1 h 31 min | 36 g | 2 g |
| 3 | [3_spino_flipper_BLACK_WHITE.gcode.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/3_spino_flipper_BLACK_WHITE.gcode.3mf) | SPINO flipper | 2 h 28 min | 82 g | 2 g |
| 4 | [4_anky_body_BLACK_WHITE.gcode.3mf](https://github.com/adityavkk/RoboWars/raw/main/files/creator_5_pro/4_anky_body_BLACK_WHITE.gcode.3mf) | ANKY body, which replaces the green one | 6 h 50 min | 179 g | 14 g |

Allow about 25% more time than the table says. Print the body last, because the green body still works and the other parts are missing.

Don't print these parts from the other folders in this repo. Those files were sliced for the old printer, and the lower jaw there doesn't have the new ribs that make the flipper stronger.

## Set up the printer once

1. Copy the four files to a USB stick formatted as FAT32. Don't put them in a folder on the stick.
2. Load white PLA in head 1 and black PLA in head 2. On the **Filament** screen, set the type of both to PLA and set their colors.
3. Wash the build plate with dish soap, dry it, and put it in the printer.
4. Run **Control > Calibrate > Leveling**.
5. Take the build plate out, and then run **Control > Calibrate > Extruder Offset Calibration**. The calibration takes 15 to 20 minutes. Put the plate back when it's finished.
6. Open the front door and take the top cover off, because PLA needs cool air. If the printer complains about the door, close the door and leave the top cover off.

## Print each file

1. Choose **Print File > USB**, pick the file, and press **Next**.
2. Match white to white and black to black, and then press **Print**.
3. Watch the first layer, because these files have been checked in simulation but not printed yet. Stop the print if an edge lifts, if plastic curls up, or if a head hits the part.
4. When the print is done, let the plate cool. Take the plate out, and bend it to release the part.
5. Cut off the thin brim around the part, and throw away the small block printed next to it. On the flipper, also snap off the two support blocks under the round ears.
6. On the body, a thin skin covers the screw holes in the two claw pockets. Push the screws through the skin.

## Slice a part again only if you have to

The `stl` folder has one STL file for each print. An STL file can't hold colors, so a part sliced from it comes out in one color. To get black and white, print the `.gcode.3mf` files.

Use 0.2 mm layers and 4 walls for every part, plus these settings:

- Claws: 40% gyroid infill and an 8 mm brim.
- Head: 25% gyroid infill and a 6 mm brim.
- Flipper: 100% infill, an 8 mm brim, and supports under the two round ears.
- Body: 10% lightning infill, with 40% gyroid infill around the three servo pockets.
