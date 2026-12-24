# How to move and change things

Everything works with a few settings. You do not need to know how to code.

![Which setting moves what](previews/guide-positions.jpg)

All distances are in pixels. A higher `treeBottom` puts the tree higher on the screen.
A higher `garlandTop` puts the garland lower.

## Where to change the settings

**OBS version (`index.html`)**

1. Right-click `index.html` in the folder you use and open it with a text editor, such as Notepad.
2. Near the bottom, find the part that starts with `===== SETTINGS`.
3. Change the value after the `:` and save the file. Keep the comma at the end, and keep the quotes around words such as `"yes"`.
4. In OBS, open the properties of the Browser source and click **Refresh cache of current page**.

**StreamElements version**

Open your overlay, click the widget and change the settings on the left. Then save the overlay.

## Change the colours

![The five colour sets](previews/colours.jpg)

**OBS version:** change the `theme` line in `index.html` to `"classic"`, `"blue"`, `"gold"`, `"purple"` or `"pink"`. Use small letters.

```js
  theme: "blue",
```

**StreamElements version:** upload the 8 pictures from the colour folder you like (for example `assets/blue`) and pick them in the
8 **Picture** fields of the widget. The files have the same names in every colour folder, so upload one colour at a time.

You can also mix: for example the tree from `gold` and the garland from `classic` in StreamElements.

## Examples

Change only the lines shown. Leave the rest as it is.

**Tree on the right**

```js
  treeSide: "right",
```

**Tree further from the side** (for example next to your webcam)

```js
  treeX: 400,
```

**Smaller or bigger tree**

```js
  treeSize: 250,
```

**Tree higher up**, so it does not cover a minimap or health bar

```js
  treeBottom: 300,
```

**Garland lower**, for example under your own top bar

```js
  garlandTop: 100,
```

**Only snow, no decoration**

```js
  showTree: "no",
  showGarland: "no",
  showDrift: "no",
```

**No snow showers**

```js
  every: 0,
```

**Snow almost all the time**: a new 60-second shower every minute

```js
  every: 1,
  seconds: 60,
```

**Ultrawide version without bars above and below**

```js
  treeBottom: 5,
  garlandTop: -8,
  driftBottom: 0,
```

## All settings

| Setting | What it does | Ultrawide | Regular |
|---|---|---|---|
| `theme` | Colour set (OBS version only) | `"classic"` | `"classic"` |
| `showTree` | Christmas tree, `"yes"` or `"no"` | `"yes"` | `"yes"` |
| `treeSide` | `"left"` or `"right"` | `"left"` | `"left"` |
| `treeX` | Tree: distance from that side | `10` | `10` |
| `treeBottom` | Tree: distance from the bottom | `140` | `4` |
| `treeSize` | Tree: height | `500` | `380` |
| `showGarland` | Garland, `"yes"` or `"no"` | `"yes"` | `"yes"` |
| `garlandTop` | Garland: distance from the top | `150` | `-6` |
| `showDrift` | Line of lying snow, `"yes"` or `"no"` | `"yes"` | `"yes"` |
| `driftBottom` | Lying snow: distance from the bottom | `174` | `0` |
| `twinkle` | Seconds per twinkle of the lights | `4.8` | `4.8` |
| `every` | A snow shower every ... minutes, `0` = never | `10` | `10` |
| `seconds` | How long a shower lasts | `60` | `60` |
| `amount` | How many snowflakes | `170` | `130` |
| `chatSnow` | `!snow` in chat, StreamElements only | `"yes"` | `"yes"` |

## Use your own pictures

Replace a file in a colour folder, such as `assets/classic`, with your own transparent picture and keep the same file name.

- **Tree:** `xmas_tree_base.webp`, 720x900 pixels.
- **Garland:** `xmas_gar_base.webp`, 2560x160 pixels.
- The files ending in `_l1`, `_l2` and `_l3` are the lights. They lie exactly on top of the tree or garland and fade in and out.
  With your own tree or garland, replace them too, or use empty transparent pictures of the same size.

## Something is wrong?

- **Nothing shows up:** keep the folders together. `index.html` needs the `assets` folder next to its own folder.
- **The tree and garland are gone but it still snows:** the name after `theme` is probably misspelled.
- **Everything disappeared after an edit:** a comma or quote is probably missing. Download the file again and make the change once more.
- **Your change does not show:** click **Refresh cache of current page** in the source properties.
- **The overlay is too big or too small:** the width and height of the Browser source must match the folder name.
