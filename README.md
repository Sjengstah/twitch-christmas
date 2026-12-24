# Twitch Christmas overlay 🎄

A transparent Christmas overlay for OBS and StreamElements: a garland with twinkling lights, a decorated tree with
presents, snow lying along the bottom, and a snow shower every few minutes.

| Folder | Canvas | Made for |
|---|---|---|
| [`ultrawide-2560x1440`](ultrawide-2560x1440) | 2560x1440 | Ultrawide (21:9) games on a 16:9 canvas with a bar above and below. The garland hangs under the top bar, the tree and the snow sit on the bottom bar. |
| [`regular-1920x1080`](regular-1920x1080) | 1920x1080 | Normal full-screen 16:9 games. The garland hangs from the top edge, the tree and the snow sit on the bottom edge. |

**Ultrawide**

![Ultrawide version](previews/ultrawide.jpg)

**Regular 1080p**

![Regular version](previews/regular.jpg)

The coloured backgrounds are only there for the pictures. The overlay itself is transparent.

## Use it in OBS (easiest)

1. Download this repository (green **Code** button > **Download ZIP**) and unpack it. Keep the folders together.
2. In OBS add a **Browser** source, tick **Local file** and pick `index.html` from the folder you want.
3. Set width and height to the canvas size in the table.
4. Put the source at the top of the list.

To change settings, open `index.html` in a text editor. They are at the bottom of the file.

## Use it in StreamElements (adds `!snow` for chat)

1. Upload the 8 pictures from `assets` to your StreamElements media library.
2. Make a new overlay with the canvas size in the table and add a **Custom widget**.
3. Open its editor and paste `widget.html`, `widget.css`, `widget.js` and `fields.json` into the HTML, CSS, JS and FIELDS tabs.
4. Make the widget as big as the canvas, at position 0, 0.
5. In the widget settings, pick the matching picture for each of the 8 **Picture** fields.
6. Copy the overlay link into a Browser source in OBS. Keep that link private.

## Settings

| Setting | What it does |
|---|---|
| `showTree`, `showGarland`, `showDrift` | `yes` or `no`: tree, garland, snow along the bottom |
| `treeSide`, `treeSize` | `left` or `right`, and the height in pixels |
| `garlandTop` | Distance of the garland from the top in pixels. For ultrawide without bars, try `-8` |
| `twinkle` | Seconds per twinkle of the lights |
| `every`, `seconds` | A snow shower every ... minutes (`0` = never), and how long it lasts |
| `amount` | How many snowflakes |
| `chatSnow` | `yes` or `no`: `!snow` in chat starts a shower, at most once a minute (StreamElements only) |

## Credits

The pictures were rendered in Unreal Engine with models from the Fab pack
"Celebrations All In One Bundle - VFX & Material for Christmas Halloween Holidays".
This repository holds only the finished pictures, not the models or other files from the pack.
