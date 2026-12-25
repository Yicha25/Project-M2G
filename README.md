# Project M2G: MSFS to GeoFS

Convert Microsoft Flight Simulator scenery add-ons and view them in GeoFS.

## You need
- An **extracted** MSFS scenery add-on (not a .zip) that you're allowed to convert
- `ProjectM2G.exe` (better for big airports) or `ProjectM2G.html` (Chrome or Edge)
- The Tampermonkey browser extension

## 1. Convert for the best detail
1. Open Project M2G and accept the terms.
2. Choose the **whole add-on folder**, not a subfolder, so models and textures are all found.
3. Set these options:

| Setting | Value |
|---|---|
| Model size | `1` for original size (`0.75` makes models smaller) |
| Turn buildings around | Off, unless they face backwards |
| Flip textures | Off, unless textures look upside down |

4. Click **Convert**.
5. In the `.html` version, save or download the scene and the loader script.

The most detailed version of each model is picked automatically.

## 2. Set up GeoFS (only once)
1. Install **Tampermonkey**. In Chrome, you may also need to turn on **Allow User Scripts** for it.
2. Create a new script in Tampermonkey.
3. Delete everything in it, paste in `M2G-GeoFS-loader.user.js`, and save.

## 3. Load your scenery
1. Open or refresh GeoFS.
2. On the **M2G scenery** panel, click **Load scene**.
3. Pick your `.geofs.json` file.
4. Click **Go there**.

Load the file again each time you reopen or refresh GeoFS.

## Fixes
| Problem | Try this |
|---|---|
| No panel | Check that Tampermonkey and the script are turned on, then refresh |
| Objects float or sink | Move the **Height** slider |
| Buildings face backwards | Tick **Turn buildings around** |
| Missing models or textures | Read `conversion-report.txt` |
| Slow loading | Load one airport at a time |

## Limits
- Textures are reduced to 1024 pixels.
- `.ktx2` textures aren't supported.
- Models that aren't included in the add-on, such as MSFS built-ins, won't appear.
- Runways, taxiways and ground markings aren't converted.

## Terms
For personal use only. No pirated scenery, and don't share converted files without the author's written permission.
