# Twitch Christmas overlay 🎄

A transparent Christmas overlay for OBS and StreamElements: a garland with twinkling lights, a decorated tree with
presents, snow lying along the bottom, and a snow shower every few minutes.

[![The ultrawide overlay in OBS, with twinkling lights and falling snow](previews/demo.webp)](previews/demo.mp4)

*The ultrawide version in OBS, on top of my own stream layout (the red and grey bars are not included).
Click for the [full video](previews/demo.mp4).*

| Folder | Canvas | Made for |
|---|---|---|
| [`ultrawide-2560x1440`](ultrawide-2560x1440) | 2560x1440 | Ultrawide (21:9) games on a 16:9 canvas with a bar above and below. The garland hangs under the top bar, the tree and the snow sit on the bottom bar. |
| [`regular-1920x1080`](regular-1920x1080) | 1920x1080 | Normal full-screen 16:9 games. The garland hangs from the top edge, the tree and the snow sit on the bottom edge. |

## Colours

Five colour sets, for both sizes: `classic`, `blue`, `gold`, `purple` and `pink`.

![The five colour sets side by side](previews/colours.jpg)

[![All five colours in OBS](previews/colours.webp)](previews/colours.mp4)

*The regular version in OBS. Click for the [full video](previews/colours.mp4).*

To pick one, change `theme` in `index.html`. The [guide](GUIDE.md#change-the-colours) shows how.

## The two sizes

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

**Want to move the tree or change the snow?** See the [guide](GUIDE.md).

## Use it in StreamElements (adds `!snow` for chat)

1. Pick a colour folder in `assets` and upload its 8 pictures to your StreamElements media library.
2. Make a new overlay with the canvas size in the table and add a **Custom widget**.
3. Open its editor and paste `widget.html`, `widget.css`, `widget.js` and `fields.json` into the HTML, CSS, JS and FIELDS tabs.
4. Make the widget as big as the canvas, at position 0, 0.
5. In the widget settings, pick the matching picture for each of the 8 **Picture** fields.
6. Copy the overlay link into a Browser source in OBS. Keep that link private.

## Move and change things

You can move, resize or hide the tree, the garland and the snow. The [guide](GUIDE.md) shows how, with a picture and ready-made examples.

## Sharing

Free to use on your stream. You may change it and share it with others. Have a merry Christmas!

## My other projects

**Websites**

- [PlaysOnLinux](https://playsonlinux.com): a searchable catalog of software, hardware, guides and communities for gaming on Linux.
- [TuxGamesVerdict](https://tuxgamesverdict.com): does it play on Linux? Verdicts from real players.

**On GitHub**

- [kde-desktop-themes](https://github.com/Sjengstah/kde-desktop-themes): fan-made KDE Plasma 6 themes inspired by LCARS, F1, Dutch football, Maastricht, Star Wars and Stargate.
- [lcars-desktop](https://github.com/Sjengstah/lcars-desktop): a Star Trek LCARS look for KDE Plasma 6.
- [rbr-desktop](https://github.com/Sjengstah/rbr-desktop): an unofficial F1 Red Bull Racing-style desktop for KDE Plasma 6.
- [All my public repositories](https://github.com/Sjengstah?tab=repositories)

## Feedback

Do you have feedback, a question or an idea? You can reach me on my Discord: https://discord.gg/4R8VmVHcnQ

## Credits

The pictures were rendered in Unreal Engine with models from the Fab pack
"Celebrations All In One Bundle - VFX & Material for Christmas Halloween Holidays".
This repository holds only the finished pictures, not the models or other files from the pack.
