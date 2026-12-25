# Project M2G: MSFS to GeoFS

Convert Microsoft Flight Simulator scenery add-ons and view them in GeoFS.

## Download
1. Go to the [download page](YOUR-DOWNLOAD-LINK).
2. Download **one** of these:

| File | Best for |
|---|---|
| `ProjectM2G.exe` | Windows, especially big airports |
| `ProjectM2G.html` | Running in Chrome or Edge without installing anything |

3. If you chose the `.exe`, also download `M2G-GeoFS-loader.user.js`. The `.html` version has its own button for it.
4. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.

**To open it:** double-click the file.

**Windows warning:** the `.exe` isn't code-signed, so Windows may say it protected your PC. If you got it from the link above, click **More info**, then **Run anyway**.

**Nothing opens?** The `.exe` needs [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/), which most Windows 10 and 11 PCs already have.

## Before you start
You need an **extracted** MSFS scenery add-on (not a .zip) that you're allowed to convert.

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
1. Open Tampermonkey and create a new script. In Chrome, you may also need to turn on **Allow User Scripts** for Tampermonkey.
2. Open `M2G-GeoFS-loader.user.js` with Notepad and copy everything, `M2G-GeoFS-loader.user.js` can be found in `M2G-Scenery` under the output scenery folder
3. Delete everything in the new script, paste, and save.

## 3. Load your scenery
1. Open or refresh GeoFS.
2. On the **M2G scenery** panel, click **Load scene**.
3. Pick your `.geofs.json` file, `.geofs.json` can be found in `M2G-Scenery` under the output scenery folder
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
