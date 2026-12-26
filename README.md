# Project M2G

Convert Microsoft Flight Simulator scenery add-ons and view them in GeoFS.

# Disclaimer

You may only use, convert, or modify scenery, models, textures, and associated assets that you have legally purchased or obtained from an authorized source, for personal use only, and for which you hold explicit, documented permission from the original author or copyright holder permitting modification and conversion. Converting, modifying, porting, or retexturing a model does ***NOT*** transfer ownership or grant you permission to: ***reupload, redistribute (publicly or privately, including direct messages or private servers), republish (whether standalone or included in a bundle, pack, or patch), re-release, resell, monetize, rehost, relicense, or claim authorship***. Sharing for free or without profit does ***NOT*** exempt you from these rules. Credit is ***NOT*** permission from the original scenery author, format changes do not make it your work, and edits do not bypass copyright restrictions. All rights to the original scenery and its components shall remain exclusively with the original copyright holder. Unauthorized conversions or distributions will be subject to removal, reporting, and applicable copyright enforcement.

Any decision to resell, repost, or otherwise distribute converted assets without authorization is made solely at **your own discretion and serves as your explicit acknowledgment and acceptance of all associated legal risks and consequences**. You bear sole responsibility for your actions. We expressly disclaim all liability, responsibility, and involvement in connection with any claims, legal proceedings, penalties, or damages arising from your misuse or non-compliance.

## Get started

![screenshot](Images/osm.png)
Default GeoFS OSM building
![screenshot](Images/entirere.png)
Converted MSFS scenery in GeoFS

## Download(For Windows)
1. Go to the [download page](https://github.com/Yicha25/Project-M2G/blob/main/ProjectM2G-for-windows.zip).
2. Download ProjectM2G-for-windows.zip
3. Extract the file
4. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser if you haven't.

**To open it:** double-click the file.

**Windows warning:** the `.exe` isn't code-signed, so Windows may say it protected your PC. If you got it from the link above, click **More info**, then **Run anyway**.

**Nothing opens?** The `.exe` needs [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/), which most Windows 10 and 11 PCs already have.

## Download(For Mac)
1. Go to the [download page](https://github.com/Yicha25/Project-M2G/blob/main/ProjectM2G-for-mac.zip).
2. Download ProjectM2G-for-mac.zip
3. Extract the file
4. The application shoud be in `project M2G.app > Contents > MacOS`

**Mac version is NOT tested, so I'm not sure it work or not.**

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
2. Open `M2G-GeoFS-loader.user.js` with Notepad and copy everything, `M2G-GeoFS-loader.user.js` can be found in `M2G-Scenery` under the output scenery folder or [here](https://github.com/Yicha25/Project-M2G/blob/main/M2G-GeoFS-loader.user.js)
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

## Photos
![screenshot](Images/entire.png)
![screenshot](Images/full.png)
![screenshot](Images/t1.png)
![screenshot](Images/skyb.png)
![screenshot](Images/hall.png)

## Credit
[VHHH Airport by AndyTheAussies in "flightsim.to".](https://flightsim.to/addon/122199/vhhh-hong-kong-international-airport)
All rights to the original scenery belong to its author; if you would like these images removed, please open an issue.

2026© Project M2G
