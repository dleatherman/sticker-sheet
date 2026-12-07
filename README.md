# sticker-sheet

A zero-dependency Web Component that adds a **sticker mode** to any static site. Visitors turn it on, drop stickers on top of the page, and drag them anywhere. Stickers are saved in `localStorage` for each URL, so they're still there when the visitor comes back to that page.

- Each sticker pins to the content element under it, so it follows that content when the page reflows at other window sizes.
- Sticker mode on/off, and whether the tray is hidden, are remembered across every page of the site.
- Stickers show only while sticker mode is on.
- Works with mouse, touch (Pointer Events) and keyboard.

## Install

### From a CDN

No build step needed. Add this to your pages:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@dleatherman/sticker-sheet@1/sticker-sheet.js"></script>
```

`@1` gets the latest 1.x release. Use an exact version, such as `@1.0.0`, to pin it. The file is also on unpkg at `https://unpkg.com/@dleatherman/sticker-sheet@1/sticker-sheet.js`.

### From npm

```sh
npm install @dleatherman/sticker-sheet
```

Then import it once from your own JavaScript. Importing it registers the `<sticker-sheet>` element:

```js
import "@dleatherman/sticker-sheet";
```

Or copy `node_modules/@dleatherman/sticker-sheet/sticker-sheet.js` into your site and load it with a `<script type="module">` tag.

## Usage

Load the script, then put one `<sticker-sheet>` directly inside `<body>` on every page:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@dleatherman/sticker-sheet@1/sticker-sheet.js"></script>

<sticker-sheet storage-key="my-site"></sticker-sheet>
```

With no children it uses 12 built-in stickers made from [Font Awesome Free](https://fontawesome.com/search?f=classic&s=regular&ic=free-collection) icons: a colored outline (regular style) over a white fill (the solid style's shape): `heart`, `star`, `face-smile-beam`, `face-grin-stars`, `thumbs-up`, `lightbulb`, `sun`, `moon`, `gem`, `snowflake`, `lemon` and `paper-plane`. These ids are what `add()` takes.

### Custom stickers

Any child with a `data-sticker="id"` attribute becomes a sticker option: an image, an inline SVG, or any other element. Each placed sticker stores only its id and is drawn by cloning that child, so give each option a stable id.

```html
<sticker-sheet storage-key="my-site" include-defaults>
	<img data-sticker="bolt" src="/stickers/bolt.svg" alt="Lightning bolt">
	<svg data-sticker="smile" data-label="Smiley" viewBox="0 0 100 100">…</svg>
	<span data-sticker="party" data-label="Party popper" style="font-size: 80cqh">🎉</span>
</sticker-sheet>
```

The sticker's name for screen readers comes from `data-label`, then `alt`, then `aria-label`, then the id. Images with transparent backgrounds look best, because the white "die-cut" outline follows the image's shape.

## Interactions

| Action | How |
| --- | --- |
| Turn sticker mode on/off | **Stickers** button (bottom right), or `Esc` to turn it off |
| Hide/show the tray | Chevron button next to **Stickers**. Sticker mode stays on, so placed stickers stay visible and draggable. |
| Add a sticker | Click an option in the tray (it drops in the middle of the screen), or drag it from the tray onto the page |
| Move a sticker | Drag it, or focus it and use the arrow keys (`Shift` for bigger steps) |
| Remove a sticker | Drag it back onto the tray (it turns into a trash can while you drag), or focus it and press `Delete`/`Backspace` |
| Remove all on this page | **Clear page** in the tray |

New stickers get a small random tilt.

## Attributes

| Attribute | Description |
| --- | --- |
| `storage-key` | `localStorage` namespace. Default `sticker-sheet`. Use the same key on every page of a site. |
| `active` | Present while sticker mode is on. Set or remove it to change the mode. |
| `include-defaults` | Keep the built-in stickers alongside your custom `data-sticker` children. |
| `minimized` | Present while the tray is hidden. Set or remove it to hide or show the tray. |

## CSS custom properties

| Property | Default |
| --- | --- |
| `--sticker-size` | `64px` |
| `--sticker-outline` | `#fff` (the die-cut border) |
| `--sticker-accent` | `#222` (toggle button and focus rings) |
| `--sticker-accent-foreground` | `#fff` |
| `--sticker-z` | `2147483000` |

You can also style the shadow parts `toggle`, `collapse`, `tray`, `option`, `layer`, `sticker` and `art` with `::part()`.

## JavaScript

```js
const sheet = document.querySelector("sticker-sheet");

sheet.active = true;        // turn sticker mode on
sheet.minimized = true;     // hide the tray, stay in sticker mode
sheet.add("star");          // add a sticker in the middle of the viewport
sheet.add("star", x, y);    // …or at viewport coordinates
sheet.remove(uid);
sheet.clear();              // pass true to ask first
sheet.stickers;             // copy of this page's saved stickers

sheet.addEventListener("sticker-sheet:mode", (e) => e.detail.active);
sheet.addEventListener("sticker-sheet:change", (e) => e.detail.stickers);
```

## How positions are saved

When a sticker is dropped, the component finds the page element under its center and saves a CSS selector for it (the element's `#id` if it has a unique one, otherwise an `nth-of-type` path). It also saves where the sticker sits inside that element, as a fraction of the element's width and height. If the selector stops matching later, for example after the markup changes, the sticker falls back to a saved page position.

Data is kept under `localStorage["<storage-key>:page:<pathname>"]`. The mode is kept under `"<storage-key>:mode"`, and the tray state under `"<storage-key>:tray"`. Changes in one tab show up in other open tabs.

## Credits

The default stickers and the tray's trash icon are [Font Awesome Free](https://fontawesome.com) 7.3.1 icons by Fonticons, Inc., used under the [CC BY 4.0 license](https://fontawesome.com/license/free). The credit comment above `static defaults` in `sticker-sheet.js` must stay in place.

## Development

```sh
npm start
```

Then open `demo.html`, and from there `demo-2.html`, which uses custom stickers.
