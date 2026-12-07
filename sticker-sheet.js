class StickerSheet extends HTMLElement {
	static tagName = "sticker-sheet";

	static attrs = {
		active: "active",
		includeDefaults: "include-defaults",
		minimized: "minimized",
		storageKey: "storage-key",
	};

	// Default stickers: Font Awesome Free 7.3.1 icons by @fontawesome - https://fontawesome.com
	// License - https://fontawesome.com/license/free (Icons: CC BY 4.0). Copyright 2026 Fonticons, Inc.
	// Each sticker is the solid icon in white with the regular (outline) icon in color on top.
	// Used when no [data-sticker] children are given.
	static defaults = {
		heart: `<svg viewBox="0 0 512 512" aria-hidden="true" style="color: #ff4d6d"><path fill="#fff" d="M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z"/><path fill="currentColor" d="M378.9 80c-27.3 0-53 13.1-69 35.2l-34.4 47.6c-4.5 6.2-11.7 9.9-19.4 9.9s-14.9-3.7-19.4-9.9l-34.4-47.6c-16-22.1-41.7-35.2-69-35.2-47 0-85.1 38.1-85.1 85.1 0 49.9 32 98.4 68.1 142.3 41.1 50 91.4 94 125.9 120.3 3.2 2.4 7.9 4.2 14 4.2s10.8-1.8 14-4.2c34.5-26.3 84.8-70.4 125.9-120.3 36.2-43.9 68.1-92.4 68.1-142.3 0-47-38.1-85.1-85.1-85.1zM271 87.1c25-34.6 65.2-55.1 107.9-55.1 73.5 0 133.1 59.6 133.1 133.1 0 68.6-42.9 128.9-79.1 172.8-44.1 53.6-97.3 100.1-133.8 127.9-12.3 9.4-27.5 14.1-43.1 14.1s-30.8-4.7-43.1-14.1C176.4 438 123.2 391.5 79.1 338 42.9 294.1 0 233.7 0 165.1 0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1l15 20.7 15-20.7z"/></svg>`,
		star: `<svg viewBox="0 0 576 512" aria-hidden="true" style="color: #ffb703"><path fill="#fff" d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/><path fill="currentColor" d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>`,
		"face-smile-beam": `<svg viewBox="0 0 512 512" aria-hidden="true" style="color: #f4a100"><path fill="#fff" d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM165.4 321.9c20.4 28 53.4 46.1 90.6 46.1s70.2-18.1 90.6-46.1c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5C356.3 390 309.2 416 256 416s-100.3-26-129.4-65.9c-7.8-10.7-5.4-25.7 5.3-33.5s25.7-5.4 33.5 5.3zM176 180c-15.5 0-28 12.5-28 28l0 8c0 11-9 20-20 20s-20-9-20-20l0-8c0-37.6 30.4-68 68-68s68 30.4 68 68l0 8c0 11-9 20-20 20s-20-9-20-20l0-8c0-15.5-12.5-28-28-28zm132 28l0 8c0 11-9 20-20 20s-20-9-20-20l0-8c0-37.6 30.4-68 68-68s68 30.4 68 68l0 8c0 11-9 20-20 20s-20-9-20-20l0-8c0-15.5-12.5-28-28-28s-28 12.5-28 28z"/><path fill="currentColor" d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm177.3 63.4C192.3 335 218.4 352 256 352s63.7-17 78.7-32.6c9.2-9.6 24.4-9.9 33.9-.7s9.9 24.4 .7 33.9c-22.1 23-60 47.4-113.3 47.4s-91.2-24.4-113.3-47.4c-9.2-9.6-8.9-24.8 .7-33.9s24.8-8.9 33.9 .7zM176 180c-15.5 0-28 12.5-28 28l0 8c0 11-9 20-20 20s-20-9-20-20l0-8c0-37.6 30.4-68 68-68s68 30.4 68 68l0 8c0 11-9 20-20 20s-20-9-20-20l0-8c0-15.5-12.5-28-28-28zm132 28l0 8c0 11-9 20-20 20s-20-9-20-20l0-8c0-37.6 30.4-68 68-68s68 30.4 68 68l0 8c0 11-9 20-20 20s-20-9-20-20l0-8c0-15.5-12.5-28-28-28s-28 12.5-28 28z"/></svg>`,
		"face-grin-stars": `<svg viewBox="0 0 512 512" aria-hidden="true" style="color: #ff7b00"><path fill="#fff" d="M256 512c141.4 0 256-114.6 256-256 0-24.4-3.4-48.1-9.8-70.5 18.6-36.1-2.7-83.6-46.7-90-46.9-58.3-118.9-95.5-199.5-95.5S103.4 37.3 56.5 95.5c-44 6.4-65.3 53.9-46.7 90-6.4 22.4-9.8 46-9.8 70.5 0 141.4 114.6 256 256 256zM386.7 324.9c11.9-3.7 23.9 6.3 19.6 18.1-22.4 61.3-81.3 105.1-150.3 105.1S128.1 404.2 105.7 342.9c-4.3-11.8 7.7-21.8 19.6-18.1 39.2 12.2 83.7 19.1 130.7 19.1s91.5-6.9 130.7-19.1zm-31.6-231c5.3-10.7 20.5-10.7 25.8 0l20.9 42.4 46.7 6.8c11.8 1.7 16.5 16.2 8 24.5l-33.8 33 8 46.6c2 11.7-10.3 20.7-20.9 15.2l-41.8-22-41.8 22c-10.5 5.5-22.9-3.4-20.9-15.2l8-46.6-33.8-33c-8.5-8.3-3.8-22.8 8-24.5l46.7-6.8 20.9-42.4zm-198.2 0l20.9 42.4 46.7 6.8c11.8 1.7 16.5 16.2 8 24.5l-33.8 33 8 46.6c2 11.7-10.3 20.7-20.9 15.2l-41.8-22-41.8 22c-10.5 5.5-22.9-3.4-20.9-15.2l8-46.6-33.8-33c-8.5-8.3-3.8-22.8 8-24.5l46.7-6.8 20.9-42.4c5.3-10.7 20.5-10.7 25.8 0z"/><path fill="currentColor" d="M0 256c0-29.6 5-57.9 14.2-84.4l17.3 16.9-4.6 27c-4.2 24.4 5.6 46.2 22 59.9 9.8 105.8 98.8 188.7 207.1 188.7s197.4-82.8 207.1-188.6c16.4-13.7 26.1-35.4 22-59.9l-4.6-27 17.3-16.9c9.2 26.4 14.2 54.8 14.2 84.4 0 141.4-114.6 256-256 256S0 397.4 0 256zM256 48c-15.2 0-30 1.6-44.3 4.7L201.4 31.8C197 23 191.1 15.8 184.2 10.2 207 3.6 231.1 0 256 0s49 3.6 71.8 10.2C320.9 15.8 315 23 310.6 31.8L300.3 52.7C286 49.6 271.2 48 256 48zM372.2 302.3c11.8-3.6 23.7 6.1 19.6 17.8-19.8 55.9-73.1 96-135.8 96-62.7 0-116-40-135.8-95.9-4.1-11.6 7.8-21.4 19.6-17.8 34.7 10.6 74.2 16.5 116.1 16.5 42 0 81.5-6 116.3-16.6zM353.7 53.1c5.9-11.9 22.8-11.9 28.7 0l23.3 47.2 52 7.6c13.1 1.9 18.4 18 8.9 27.3l-37.7 36.7 8.9 51.8c2.2 13.1-11.5 23-23.2 16.9L368 216 321.5 240.5c-11.7 6.2-25.5-3.8-23.2-16.9l8.9-51.8-37.7-36.7c-9.5-9.3-4.3-25.4 8.9-27.3l52-7.6 23.3-47.2zm-195.3 0l23.3 47.2 52 7.6c13.1 1.9 18.4 18 8.9 27.3l-37.7 36.7 8.9 51.8c2.2 13.1-11.5 23-23.2 16.9L144 216 97.5 240.5c-11.7 6.2-25.5-3.8-23.2-16.9l8.9-51.8-37.7-36.7c-9.5-9.3-4.3-25.4 8.9-27.3l52-7.6 23.3-47.2c5.9-11.9 22.8-11.9 28.7 0z"/></svg>`,
		"thumbs-up": `<svg viewBox="0 0 512 512" aria-hidden="true" style="color: #3a86ff"><path fill="#fff" d="M80 160c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32L0 192c0-17.7 14.3-32 32-32l48 0zM270.6 16C297.9 16 320 38.1 320 65.4l0 4.2c0 6.8-1.3 13.6-3.8 19.9L288 160 448 160c26.5 0 48 21.5 48 48 0 19.7-11.9 36.6-28.9 44 17 7.4 28.9 24.3 28.9 44 0 23.4-16.8 42.9-39 47.1 4.4 7.3 7 15.8 7 24.9 0 22.2-15 40.8-35.4 46.3 2.2 5.5 3.4 11.5 3.4 17.7 0 26.5-21.5 48-48 48l-87.9 0c-36.3 0-71.6-12.4-99.9-35.1L184 435.2c-15.2-12.1-24-30.5-24-50l0-186.6c0-14.9 3.5-29.6 10.1-42.9L226.3 43.3C234.7 26.6 251.8 16 270.6 16z"/><path fill="currentColor" d="M171.5 38.8C192.3 4 236.5-10 274 7.6l7.2 3.8C316 32.3 330 76.5 312.4 114l0 0-14.1 30 109.7 0 7.4 .4c36.3 3.7 64.6 34.4 64.6 71.6 0 13.2-3.6 25.4-9.8 36 6.1 10.6 9.7 22.8 9.8 36 0 18.3-6.9 34.8-18 47.5 1.3 5.3 2 10.8 2 16.5 0 25.1-12.9 47-32.2 59.9-1.9 35.5-29.4 64.2-64.4 67.7l-7.4 .4-104.1 0c-18 0-35.9-3.4-52.6-9.9l-7.1-3-.7-.3-6.6-3.2-.7-.3-12.2-6.5c-12.3-6.5-23.3-14.7-32.9-24.1-4.1 26.9-27.3 47.4-55.3 47.4l-32 0c-30.9 0-56-25.1-56-56L0 200c0-30.9 25.1-56 56-56l32 0c10.8 0 20.9 3.1 29.5 8.5l50.1-106.5 .6-1.2 2.7-5 .6-.9zM56 192c-4.4 0-8 3.6-8 8l0 224c0 4.4 3.6 8 8 8l32 0c4.4 0 8-3.6 8-8l0-224c0-4.4-3.6-8-8-8l-32 0zM253.6 51c-14.8-6.9-32.3-1.6-40.7 12l-2.2 4-56.8 120.9c-3.5 7.5-5.5 15.5-6 23.7l-.1 4.2 0 112.9 .2 7.9c2.4 32.7 21.4 62.1 50.7 77.7l11.5 6.1 6.3 3.1c12.4 5.6 25.8 8.5 39.4 8.5l104.1 0 2.4-.1c12.1-1.2 21.6-11.5 21.6-23.9l-.2-2.6c-.1-.9-.2-1.7-.4-2.6-2.7-12.1 4.3-24.2 16-28 9.7-3.1 16.6-12.2 16.6-22.8 0-4.3-1.1-8.2-3.1-11.8-6.3-11.1-2.8-25.2 8-32 6.8-4.3 11.2-11.8 11.2-20.2 0-7.1-3.1-13.5-8.2-18-5.2-4.6-8.2-11.1-8.2-18s3-13.4 8.2-18c5.1-4.5 8.2-10.9 8.2-18l-.1-2.4c-1.1-11.3-10.1-20.3-21.4-21.4l-2.4-.1-147.5 0c-8.2 0-15.8-4.2-20.2-11.1-4.4-6.9-5-15.7-1.5-23.1L269 93.6c7-15 1.4-32.7-12.5-41L253.6 51z"/></svg>`,
		lightbulb: `<svg viewBox="0 0 384 512" aria-hidden="true" style="color: #f2c200"><path fill="#fff" d="M292.9 384c7.3-22.3 21.9-42.5 38.4-59.9 32.7-34.4 52.7-80.9 52.7-132.1 0-106-86-192-192-192S0 86 0 192c0 51.2 20 97.7 52.7 132.1 16.5 17.4 31.2 37.6 38.4 59.9l201.7 0zM288 432l-192 0 0 16c0 44.2 35.8 80 80 80l32 0c44.2 0 80-35.8 80-80l0-16zM184 112c-39.8 0-72 32.2-72 72 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-66.3 53.7-120 120-120 13.3 0 24 10.7 24 24s-10.7 24-24 24z"/><path fill="currentColor" d="M296.5 291.1C321 265.2 336 230.4 336 192 336 112.5 271.5 48 192 48S48 112.5 48 192c0 38.4 15 73.2 39.5 99.1 21.3 22.4 44.9 54 53.3 92.9l102.4 0c8.4-39 32-70.5 53.3-92.9zm34.8 33C307.7 349 288 379.4 288 413.7l0 18.3c0 44.2-35.8 80-80 80l-32 0c-44.2 0-80-35.8-80-80l0-18.3C96 379.4 76.3 349 52.7 324.1 20 289.7 0 243.2 0 192 0 86 86 0 192 0S384 86 384 192c0 51.2-20 97.7-52.7 132.1zM144 184c0 13.3-10.7 24-24 24s-24-10.7-24-24c0-48.6 39.4-88 88-88 13.3 0 24 10.7 24 24s-10.7 24-24 24c-22.1 0-40 17.9-40 40z"/></svg>`,
		sun: `<svg viewBox="0 0 576 512" aria-hidden="true" style="color: #ff8c1a"><path fill="#fff" d="M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20.6 11.7s-16.3-4.4-20.6-11.7L211.9 439.7 107.2 466c-8.2 2-16.8-.4-22.8-6.3S76 445 78 436.8l26.2-104.7-92.6-55.5C4.4 272.2 0 264.4 0 256s4.4-16.3 11.7-20.6L104.3 179.9 78 75.1c-2-8.2 .3-16.8 6.3-22.8S99 44 107.2 46l104.7 26.2 55.5-92.6 1.8-2.6c4.5-5.7 11.4-9.1 18.8-9.1zm0 144a144 144 0 1 0 0 288 144 144 0 1 0 0-288zm0 240a96 96 0 1 1 0-192 96 96 0 1 1 0 192z"/><path fill="currentColor" d="M288-32c8 0 15.4 4 19.9 10.6l58.8 87.4 103.4-20.2c7.8-1.5 15.9 .9 21.6 6.6s8.1 13.8 6.6 21.6L478 177.3 565.4 236.1C572 240.5 576 248 576 256s-4 15.4-10.6 19.9L478 334.7 498.2 438c1.5 7.8-.9 15.9-6.6 21.6s-13.8 8.1-21.6 6.6L366.7 446 307.9 533.4C303.4 540 296 544 288 544s-15.4-4-19.9-10.6L209.3 446 105.9 466.2c-7.8 1.5-15.9-.9-21.6-6.6s-8.1-13.8-6.6-21.6L98 334.7 10.6 275.9C4 271.4 0 264 0 256s4-15.4 10.6-19.9L98 177.3 77.8 73.9c-1.5-7.8 .9-15.9 6.6-21.6s13.8-8.1 21.6-6.6l103.3 20.2 58.8-87.4 1.8-2.3C274.4-29 281-32 288-32zm-47.8 138c-5.4 8-15 12-24.5 10.2l-84-16.4 16.4 84c1.8 9.5-2.2 19.1-10.2 24.5L67 256 138 303.8c8 5.4 12 15 10.2 24.5l-16.4 84 84-16.4 3.5-.4c8.3-.4 16.3 3.6 21 10.6l47.8 71 47.8-71 2.2-2.8c5.6-6.1 14-9 22.3-7.3l84 16.4-16.4-84c-1.8-9.5 2.2-19.1 10.2-24.5l71-47.8-71-47.8c-8-5.4-12-15-10.2-24.5l16.4-84-84 16.4c-9.5 1.8-19.1-2.2-24.5-10.2l-47.8-71-47.8 71zM288 376a120 120 0 1 1 0-240 120 120 0 1 1 0 240zm0-192a72 72 0 1 0 0 144 72 72 0 1 0 0-144z"/></svg>`,
		moon: `<svg viewBox="0 0 512 512" aria-hidden="true" style="color: #6c5ce7"><path fill="#fff" d="M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 0z"/><path fill="currentColor" d="M239.3 48.7c-107.1 8.5-191.3 98.1-191.3 207.3 0 114.9 93.1 208 208 208 33.3 0 64.7-7.8 92.6-21.7-103.4-23.4-180.6-115.8-180.6-226.3 0-65.8 27.4-125.1 71.3-167.3zM0 256c0-141.4 114.6-256 256-256 19.4 0 38.4 2.2 56.7 6.3 9.9 2.2 17.3 10.5 18.5 20.5s-4 19.8-13.1 24.4c-60.6 30.2-102.1 92.7-102.1 164.8 0 101.6 82.4 184 184 184 5 0 9.9-.2 14.8-.6 10.1-.8 19.6 4.8 23.8 14.1s2 20.1-5.3 27.1C387.3 484.8 324.8 512 256 512 114.6 512 0 397.4 0 256z"/></svg>`,
		gem: `<svg viewBox="0 0 512 512" aria-hidden="true" style="color: #00b4d8"><path fill="#fff" d="M116.7 33.8c4.5-6.1 11.7-9.8 19.3-9.8l240 0c7.6 0 14.8 3.6 19.3 9.8l112 152c6.8 9.2 6.1 21.9-1.5 30.4l-232 256c-4.5 5-11 7.9-17.8 7.9s-13.2-2.9-17.8-7.9l-232-256c-7.7-8.5-8.3-21.2-1.5-30.4l112-152zm38.5 39.8c-3.3 2.5-4.2 7-2.1 10.5L210.5 179.8 63.3 192c-4.1 .3-7.3 3.8-7.3 8s3.2 7.6 7.3 8l192 16c.4 0 .9 0 1.3 0l192-16c4.1-.3 7.3-3.8 7.3-8s-3.2-7.6-7.3-8l-147.2-12.3 57.4-95.6c2.1-3.5 1.2-8.1-2.1-10.5s-7.9-2-10.7 1L256 172.2 165.9 74.6c-2.8-3-7.4-3.4-10.7-1z"/><path fill="currentColor" d="M168.5 72l87.5 93 87.5-93-175 0zM383.9 99.1l-72.3 76.9 129 0-56.6-76.9zm50 124.9L78.1 224 256 420.3 433.9 224zM71.5 176l129 0-72.3-76.9-56.6 76.9zm434.3 40.1l-232 256c-4.5 5-11 7.9-17.8 7.9s-13.2-2.9-17.8-7.9l-232-256c-7.7-8.5-8.3-21.2-1.5-30.4l112-152c4.5-6.1 11.7-9.8 19.3-9.8l240 0c7.6 0 14.8 3.6 19.3 9.8l112 152c6.8 9.2 6.1 21.9-1.5 30.4z"/></svg>`,
		snowflake: `<svg viewBox="0 0 512 512" aria-hidden="true" style="color: #48cae4"><path fill="#fff" d="M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8 3.4-20.4 16.6-17 29.4s16.6 20.4 29.4 17l66.9-17.9 61.2 35.3-61.2 35.3-66.9-17.9c-12.8-3.4-26 4.2-29.4 17s4.2 26 17 29.4l20.5 5.5-53.7 31C3.2 365.1-2 384.7 6.8 400s28.4 20.6 43.7 11.7l53.7-31-5.5 20.5c-3.4 12.8 4.2 26 17 29.4s26-4.2 29.4-17l17.9-66.9 61.2-35.3 0 70.6-49 49c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l15-15 0 62.1c0 17.7 14.3 32 32 32s32-14.3 32-32l0-62.1 15 15c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-49-49 0-70.6 61.2 35.3 17.9 66.9c3.4 12.8 16.6 20.4 29.4 17s20.4-16.6 17-29.4l-5.5-20.5 53.7 31c15.3 8.8 34.9 3.6 43.7-11.7s3.6-34.9-11.7-43.7l-53.7-31 20.5-5.5c12.8-3.4 20.4-16.6 17-29.4s-16.6-20.4-29.4-17l-66.9 17.9-61.2-35.3 61.2-35.3 66.9 17.9c12.8 3.4 26-4.2 29.4-17s-4.2-26-17-29.4l-20.5-5.5 53.7-31c15.3-8.8 20.6-28.4 11.7-43.7s-28.4-20.5-43.7-11.7l-53.7 31 5.5-20.5c3.4-12.8-4.2-26-17-29.4s-26 4.2-29.4 17l-17.9 66.9-61.2 35.3 0-70.6 49-49c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-15 15 0-62.1z"/><path fill="currentColor" d="M280.1-8c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 78.1-23-23c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l57 57 0 76.5-66.2-38.2-20.9-77.8c-3.4-12.8-16.6-20.4-29.4-17S95.2 98 98.7 110.8l8.4 31.5-67.6-39C28 96.6 13.3 100.5 6.7 112S4 138.2 15.5 144.8l67.6 39-31.5 8.4c-12.8 3.4-20.4 16.6-17 29.4s16.6 20.4 29.4 17l77.8-20.9 66.2 38.2-66.2 38.2-77.8-20.9c-12.8-3.4-26 4.2-29.4 17s4.2 26 17 29.4l31.5 8.4-67.6 39C4 373.8 .1 388.5 6.7 400s21.3 15.4 32.8 8.8l67.6-39-8.4 31.5c-3.4 12.8 4.2 26 17 29.4s26-4.2 29.4-17l20.9-77.8 66.2-38.2 0 76.5-57 57c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l23-23 0 78.1c0 13.3 10.7 24 24 24s24-10.7 24-24l0-78.1 23 23c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-57-57 0-76.5 66.2 38.2 20.9 77.8c3.4 12.8 16.6 20.4 29.4 17s20.4-16.6 17-29.4l-8.4-31.5 67.6 39c11.5 6.6 26.2 2.7 32.8-8.8s2.7-26.2-8.8-32.8l-67.6-39 31.5-8.4c12.8-3.4 20.4-16.6 17-29.4s-16.6-20.4-29.4-17l-77.8 20.9-66.2-38.2 66.2-38.2 77.8 20.9c12.8 3.4 26-4.2 29.4-17s-4.2-26-17-29.4l-31.5-8.4 67.6-39c11.5-6.6 15.4-21.3 8.8-32.8s-21.3-15.4-32.8-8.8l-67.6 39 8.4-31.5c3.4-12.8-4.2-26-17-29.4s-26 4.2-29.4 17l-20.9 77.8-66.2 38.2 0-76.5 57-57c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-23 23 0-78.1z"/></svg>`,
		lemon: `<svg viewBox="0 0 448 512" aria-hidden="true" style="color: #e9c400"><path fill="#fff" d="M448 96c0-35.3-28.7-64-64-64-6.6 0-13 1-19 2.9-22.5 7-48.1 14.9-71 9-75.2-19.1-156.4 11-213.7 68.3S-7.2 250.8 11.9 326c5.8 22.9-2 48.4-9 71-1.9 6-2.9 12.4-2.9 19 0 35.3 28.7 64 64 64 6.6 0 13-1 19.1-2.9 22.5-7 48.1-14.9 71-9 75.2 19.1 156.4-11 213.7-68.3S455.2 261.2 436.1 186c-5.8-22.9 2-48.4 9-71 1.9-6 2.9-12.4 2.9-19.1zM222.7 143c-52 15.2-96.5 59.7-111.7 111.7-3.7 12.7-17.1 20-29.8 16.3S61.2 254 65 241.3c19.8-67.7 76.6-124.5 144.3-144.3 12.7-3.7 26.1 3.6 29.8 16.3s-3.6 26.1-16.3 29.8z"/><path fill="currentColor" d="M368 80c-3.2 0-6.2 .4-8.9 1.3-19.1 5.5-46.1 10.7-74.3 3.3-57.4-14.9-124.6 7.4-174.7 57.5S37.7 259.4 52.6 316.8c7.3 28.2 2.2 55.2-3.3 74.3-.8 2.8-1.3 5.8-1.3 8.9 0 17.7 14.3 32 32 32 3.2 0 6.2-.4 8.9-1.3 19.1-5.5 46.1-10.7 74.3-3.3 57.4 14.9 124.6-7.4 174.7-57.5s72.4-117.3 57.5-174.7c-7.3-28.2-2.2-55.2 3.3-74.3 .8-2.8 1.3-5.8 1.3-8.9 0-17.7-14.3-32-32-32zm0-48c44.2 0 80 35.8 80 80 0 7.7-1.1 15.2-3.1 22.3-4.6 15.8-7.1 32.9-3 48.9 20.1 77.6-10.9 161.5-70 220.7s-143.1 90.2-220.7 70c-16-4.1-33-1.6-48.9 3-7.1 2-14.6 3.1-22.3 3.1-44.2 0-80-35.8-80-80 0-7.7 1.1-15.2 3.1-22.3 4.6-15.8 7.1-32.9 3-48.9-20.1-77.6 10.9-161.5 70-220.7S219.3 18 296.8 38.1c16 4.1 33 1.6 48.9-3 7.1-2 14.6-3.1 22.3-3.1zM246.7 167c-52 15.2-96.5 59.7-111.7 111.7-3.7 12.7-17.1 20-29.8 16.3S85.2 278 89 265.3c19.8-67.7 76.6-124.5 144.3-144.3 12.7-3.7 26.1 3.6 29.8 16.3s-3.6 26.1-16.3 29.8z"/></svg>`,
		"paper-plane": `<svg viewBox="0 0 576 512" aria-hidden="true" style="color: #2ec4b6"><path fill="#fff" d="M536.4-26.3c9.8-3.5 20.6-1 28 6.3s9.8 18.2 6.3 28l-178 496.9c-5 13.9-18.1 23.1-32.8 23.1-14.2 0-27-8.6-32.3-21.7l-64.2-158c-4.5-11-2.5-23.6 5.2-32.6l94.5-112.4c5.1-6.1 4.7-15-.9-20.6s-14.6-6-20.6-.9L229.2 276.1c-9.1 7.6-21.6 9.6-32.6 5.2L38.1 216.8c-13.1-5.3-21.7-18.1-21.7-32.3 0-14.7 9.2-27.8 23.1-32.8l496.9-178z"/><path fill="currentColor" d="M290.5 287.7L491.4 86.9 359 456.3 290.5 287.7zM457.4 53L256.6 253.8 88 185.3 457.4 53zM38.1 216.8l205.8 83.6 83.6 205.8c5.3 13.1 18.1 21.7 32.3 21.7 14.7 0 27.8-9.2 32.8-23.1L570.6 8c3.5-9.8 1-20.6-6.3-28s-18.2-9.8-28-6.3L39.4 151.7c-13.9 5-23.1 18.1-23.1 32.8 0 14.2 8.6 27 21.7 32.3z"/></svg>`,
	};

	// Font Awesome Free 7.3.1 "trash-can" (regular), same license and credit as the defaults above.
	static trash = `<svg viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M166.2-16c-13.3 0-25.3 8.3-30 20.8L120 48 24 48C10.7 48 0 58.7 0 72S10.7 96 24 96l400 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-96 0-16.2-43.2C307.1-7.7 295.2-16 281.8-16L166.2-16zM32 144l0 304c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-304-48 0 0 304c0 8.8-7.2 16-16 16L96 464c-8.8 0-16-7.2-16-16l0-304-48 0zm160 72c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 176c0 13.3 10.7 24 24 24s24-10.7 24-24l0-176zm112 0c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 176c0 13.3 10.7 24 24 24s24-10.7 24-24l0-176z"/></svg>`;

	static chevron = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;

	static icon = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9.5L21 14.5V5a2 2 0 0 0-2-2z"/><path d="M15 21v-4a2 2 0 0 1 2-2h4"/></svg>`;

	static style = `
:host {
	--_size: var(--sticker-size, 64px);
	--_outline: var(--sticker-outline, #fff);
	--_accent: var(--sticker-accent, #222);
	--_accent-fg: var(--sticker-accent-foreground, #fff);
	position: absolute;
	top: 0;
	left: 0;
	width: 0;
	height: 0;
	z-index: var(--sticker-z, 2147483000);
	font-family: system-ui, sans-serif;
}

[hidden] {
	display: none !important;
}

.layer {
	position: absolute;
	top: 0;
	left: 0;
	width: 0;
	height: 0;
	/* Width is set to the page width in layout(), so a sticker can never make the page scroll sideways. */
	overflow-x: clip;
	z-index: 0; /* Keeps sticker stacking below the tray and toggle. */
	pointer-events: none;
}

:host(:not([active])) .layer,
:host(:not([active])) .tray,
:host(:not([active])) .collapse,
:host([minimized]) .tray {
	display: none;
}

button {
	font: inherit;
	color: inherit;
	cursor: pointer;
}

.sticker {
	position: absolute;
	left: 0;
	top: 0;
	width: var(--_size);
	height: var(--_size);
	margin: 0;
	padding: 0;
	border: 0;
	border-radius: 8px;
	background: none;
	pointer-events: auto;
	touch-action: none;
	cursor: grab;
	transform: translate(-50%, -50%) rotate(var(--rot, 0deg));
	transition: transform .15s ease;
	-webkit-tap-highlight-color: transparent;
}

.sticker:focus-visible {
	outline: 2px dashed var(--_accent);
	outline-offset: 6px;
}

.sticker.lifted {
	cursor: grabbing;
	transform: translate(-50%, -50%) rotate(var(--rot, 0deg)) scale(1.12);
	transition: none;
}

.art {
	display: block;
	width: 100%;
	height: 100%;
	container-type: size;
	pointer-events: none;
	filter:
		drop-shadow(2px 0 0 var(--_outline))
		drop-shadow(-2px 0 0 var(--_outline))
		drop-shadow(0 2px 0 var(--_outline))
		drop-shadow(0 -2px 0 var(--_outline))
		drop-shadow(0 2px 3px rgb(0 0 0 / .3));
}

.lifted .art {
	filter:
		drop-shadow(2px 0 0 var(--_outline))
		drop-shadow(-2px 0 0 var(--_outline))
		drop-shadow(0 2px 0 var(--_outline))
		drop-shadow(0 -2px 0 var(--_outline))
		drop-shadow(0 10px 12px rgb(0 0 0 / .3));
}

.art > * {
	display: block;
	width: 100%;
	height: 100%;
	object-fit: contain;
	-webkit-user-drag: none;
	user-select: none;
}

.controls {
	position: fixed;
	z-index: 1;
	right: 16px;
	bottom: 16px;
	display: flex;
	align-items: center;
	gap: 8px;
}

.collapse {
	display: grid;
	place-items: center;
	width: 40px;
	height: 40px;
	padding: 0;
	border: 2px solid var(--_accent);
	border-radius: 50%;
	background: var(--_accent-fg);
	color: var(--_accent);
	box-shadow: 0 2px 8px rgb(0 0 0 / .2);
}

.collapse svg {
	width: 18px;
	height: 18px;
	transition: transform .15s ease;
}

.collapse[aria-expanded="false"] svg {
	transform: rotate(180deg);
}

.toggle {
	display: flex;
	align-items: center;
	gap: 6px;
	padding: 10px 14px;
	border: 2px solid var(--_accent);
	border-radius: 999px;
	background: var(--_accent-fg);
	color: var(--_accent);
	font-size: 14px;
	font-weight: 600;
	box-shadow: 0 2px 8px rgb(0 0 0 / .2);
}

.toggle[aria-pressed="true"] {
	background: var(--_accent);
	color: var(--_accent-fg);
}

.toggle svg {
	width: 18px;
	height: 18px;
}

.toggle:focus-visible,
.collapse:focus-visible,
.option:focus-visible,
.clear:focus-visible {
	outline: 2px solid var(--_accent);
	outline-offset: 2px;
}

.tray {
	position: fixed;
	z-index: 1;
	right: 16px;
	bottom: 72px;
	display: flex;
	flex-direction: column;
	gap: 8px;
	width: max-content;
	max-width: calc(100vw - 32px);
	max-height: calc(100dvh - 104px);
	padding: 12px;
	border: 2px solid transparent;
	border-radius: 16px;
	background: rgb(255 255 255 / .96);
	color: #222;
	box-shadow: 0 6px 24px rgb(0 0 0 / .2);
	transition: border-color .15s, background-color .15s;
}

.options {
	--_cols: 6;
	--_option: 52px;
	--_gap: 8px;
	display: flex;
	flex-wrap: wrap;
	gap: var(--_gap);
	max-width: calc(var(--_cols) * var(--_option) + (var(--_cols) - 1) * var(--_gap));
	min-height: 0;
	overflow-y: auto;
}

.option {
	flex: none;
	width: var(--_option);
	height: var(--_option);
	padding: calc(var(--_option) / 9);
	border: 0;
	border-radius: 10px;
	background: #f1f1f1;
	touch-action: none;
}

.option:hover {
	background: #e4e4e4;
}

.option .art > * {
	pointer-events: none;
}

.footer {
	/* Takes the options' width instead of widening the tray. */
	width: 0;
	min-width: 100%;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	font-size: 12px;
	color: #666;
}

.help {
	line-height: 1.35;
}

.clear {
	flex: none;
	white-space: nowrap;
	padding: 4px 8px;
	border: 1px solid #ccc;
	border-radius: 6px;
	background: #fff;
	font-size: 12px;
}

/* Covers the tray while a sticker is dragged, to show it's a drop target for removing. */
.trash {
	position: absolute;
	inset: 0;
	display: none;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 8px;
	color: #666;
	font-size: 13px;
	font-weight: 600;
	pointer-events: none;
}

.trash svg {
	width: 36px;
	height: 42px;
	transition: transform .15s ease;
}

.tray.dragging .trash {
	display: flex;
}

/* Only the trash shows while dragging; hidden rather than removed so the tray keeps its size. */
.tray.dragging .options,
.tray.dragging .footer {
	visibility: hidden;
}

.tray.over {
	border-color: #e5484d;
	background: rgb(255 236 236 / .97);
}

.tray.over .trash {
	color: #e5484d;
}

.tray.over .trash svg {
	transform: scale(1.15) rotate(-8deg);
}

@media (max-width: 480px) {
	.options {
		--_cols: 4;
		--_option: 44px;
		--_gap: 6px;
	}

	.tray {
		padding: 10px;
	}
}

@media (prefers-reduced-motion: reduce) {
	.sticker,
	.collapse svg,
	.trash svg {
		transition: none;
	}
}
`;

	static get observedAttributes() {
		return [StickerSheet.attrs.active, StickerSheet.attrs.minimized];
	}

	// Build a selector that finds `el` again on a later visit.
	static cssPath(el) {
		const parts = [];
		while (el && el !== document.body && el !== document.documentElement) {
			if (el.id && document.querySelectorAll(`#${CSS.escape(el.id)}`).length === 1) {
				parts.unshift(`#${CSS.escape(el.id)}`);
				return parts.join(" > ");
			}
			let index = 1;
			let sibling = el;
			while ((sibling = sibling.previousElementSibling)) {
				if (sibling.localName === el.localName) index++;
			}
			parts.unshift(`${CSS.escape(el.localName)}:nth-of-type(${index})`);
			el = el.parentElement;
		}
		parts.unshift("body");
		return parts.join(" > ");
	}

	#options = new Map(); // type -> { label, node }
	#stickers = []; // saved records
	#elements = new Map(); // uid -> button
	#drag = null;
	#suppressClick = false;
	#layoutQueued = false;
	#z = 1;
	#resizeObserver = null;
	#ready = false;

	get storageKey() {
		return this.getAttribute(StickerSheet.attrs.storageKey) || "sticker-sheet";
	}

	get active() {
		return this.hasAttribute(StickerSheet.attrs.active);
	}

	set active(value) {
		this.toggleAttribute(StickerSheet.attrs.active, Boolean(value));
	}

	get minimized() {
		return this.hasAttribute(StickerSheet.attrs.minimized);
	}

	set minimized(value) {
		this.toggleAttribute(StickerSheet.attrs.minimized, Boolean(value));
	}

	get stickers() {
		return this.#stickers.map((s) => ({ ...s }));
	}

	get #pageKey() {
		return `${this.storageKey}:page:${location.pathname}`;
	}

	get #modeKey() {
		return `${this.storageKey}:mode`;
	}

	get #trayKey() {
		return `${this.storageKey}:tray`;
	}

	connectedCallback() {
		if (!this.shadowRoot) this.#render();
		// Wait for the page (and any [data-sticker] children) to finish parsing.
		if (document.readyState === "loading") {
			document.addEventListener("DOMContentLoaded", () => this.isConnected && this.#init(), { once: true });
		} else {
			this.#init();
		}
	}

	#init() {
		if (this.#ready) return;

		this.#collectOptions();
		this.#renderOptions();
		this.#load();

		const storedMode = this.#read(this.#modeKey);
		if (storedMode !== null) this.active = storedMode === "on";
		const storedTray = this.#read(this.#trayKey);
		if (storedTray !== null) this.minimized = storedTray === "min";

		this.#ready = true;
		this.#applyMode(false);
		this.#applyMinimized(false);

		window.addEventListener("resize", this.#queueLayout);
		window.addEventListener("scroll", this.#queueLayout, { passive: true });
		window.addEventListener("load", this.#queueLayout);
		window.addEventListener("storage", this.#onStorage);
		document.addEventListener("keydown", this.#onDocumentKeydown);
		document.fonts?.ready.then(this.#queueLayout);

		this.#resizeObserver = new ResizeObserver(this.#queueLayout);
		this.#resizeObserver.observe(document.documentElement);
		this.#resizeObserver.observe(document.body);
	}

	disconnectedCallback() {
		window.removeEventListener("resize", this.#queueLayout);
		window.removeEventListener("scroll", this.#queueLayout);
		window.removeEventListener("load", this.#queueLayout);
		window.removeEventListener("storage", this.#onStorage);
		document.removeEventListener("keydown", this.#onDocumentKeydown);
		this.#resizeObserver?.disconnect();
		this.#ready = false;
	}

	attributeChangedCallback(name, oldValue, newValue) {
		if (name === StickerSheet.attrs.active && (oldValue === null) !== (newValue === null)) {
			this.#applyMode(true);
		}
		if (name === StickerSheet.attrs.minimized && (oldValue === null) !== (newValue === null)) {
			this.#applyMinimized(true);
		}
	}

	/* Setup */

	#render() {
		const root = this.attachShadow({ mode: "open" });
		root.innerHTML = `
<style>${StickerSheet.style}</style>
<div class="layer" part="layer" role="group" aria-label="Placed stickers"></div>
<div class="tray" part="tray" id="tray" role="toolbar" aria-label="Stickers">
	<div class="options"></div>
	<div class="footer">
		<span class="help">Click or drag<br>onto the page</span>
		<button class="clear" type="button">Clear page</button>
	</div>
	<div class="trash" aria-hidden="true">${StickerSheet.trash}<span>Drop to remove</span></div>
</div>
<div class="controls">
	<button class="collapse" part="collapse" type="button" aria-controls="tray" aria-expanded="true" aria-label="Hide sticker tray" title="Hide sticker tray">${StickerSheet.chevron}</button>
	<button class="toggle" part="toggle" type="button" aria-pressed="false">${StickerSheet.icon}<span>Stickers</span></button>
</div>`;

		this.layer = root.querySelector(".layer");
		this.tray = root.querySelector(".tray");
		this.optionsEl = root.querySelector(".options");
		this.toggleButton = root.querySelector(".toggle");
		this.collapseButton = root.querySelector(".collapse");

		this.toggleButton.addEventListener("click", () => (this.active = !this.active));
		this.collapseButton.addEventListener("click", () => (this.minimized = !this.minimized));
		root.querySelector(".clear").addEventListener("click", () => this.clear(true));
		this.optionsEl.addEventListener("click", this.#onOptionClick);
		this.optionsEl.addEventListener("pointerdown", this.#onOptionPointerdown);
		this.layer.addEventListener("pointerdown", this.#onStickerPointerdown);
		this.layer.addEventListener("keydown", this.#onStickerKeydown);
		root.addEventListener("pointermove", this.#onPointermove);
		root.addEventListener("pointerup", this.#onPointerup);
		root.addEventListener("pointercancel", this.#onPointercancel);
	}

	#collectOptions() {
		this.#options.clear();
		const custom = [...this.querySelectorAll(":scope > [data-sticker]")];
		const useDefaults = custom.length === 0 || this.hasAttribute(StickerSheet.attrs.includeDefaults);

		if (useDefaults) {
			const template = document.createElement("template");
			for (const [type, svg] of Object.entries(StickerSheet.defaults)) {
				template.innerHTML = svg;
				this.#options.set(type, { label: type, node: template.content.firstElementChild });
			}
		}

		for (const el of custom) {
			const type = el.dataset.sticker;
			if (!type) continue;
			const label = el.dataset.label || el.getAttribute("alt") || el.getAttribute("aria-label") || type;
			this.#options.set(type, { label, node: el });
		}
	}

	#artFor(type) {
		const option = this.#options.get(type);
		if (!option) return null;
		const art = document.createElement("span");
		art.className = "art";
		art.part = "art";
		const clone = option.node.cloneNode(true);
		clone.removeAttribute("id");
		clone.removeAttribute("hidden");
		clone.setAttribute("aria-hidden", "true");
		if (clone.localName === "img") {
			clone.draggable = false;
			clone.alt = "";
		}
		art.append(clone);
		return art;
	}

	#renderOptions() {
		this.optionsEl.replaceChildren();
		for (const [type, { label }] of this.#options) {
			const button = document.createElement("button");
			button.type = "button";
			button.className = "option";
			button.part = "option";
			button.dataset.type = type;
			button.title = label;
			button.setAttribute("aria-label", `Add ${label} sticker`);
			button.append(this.#artFor(type));
			this.optionsEl.append(button);
		}
	}

	/* Mode */

	#applyMode(persist) {
		if (!this.#ready) return;
		const active = this.active;
		this.toggleButton.setAttribute("aria-pressed", String(active));
		if (persist) {
			this.#write(this.#modeKey, active ? "on" : "off");
			this.dispatchEvent(new CustomEvent("sticker-sheet:mode", { bubbles: true, composed: true, detail: { active } }));
		}
		if (active) this.#layout();
		if (!active && this.shadowRoot.activeElement && this.shadowRoot.activeElement !== this.toggleButton) {
			this.toggleButton.focus();
		}
	}

	#applyMinimized(persist) {
		if (!this.#ready) return;
		const minimized = this.minimized;
		const label = minimized ? "Show sticker tray" : "Hide sticker tray";
		this.collapseButton.setAttribute("aria-expanded", String(!minimized));
		this.collapseButton.setAttribute("aria-label", label);
		this.collapseButton.title = label;
		if (persist) this.#write(this.#trayKey, minimized ? "min" : "open");
		if (minimized && this.tray.contains(this.shadowRoot.activeElement)) {
			this.collapseButton.focus();
		}
	}

	/* Storage */

	#read(key) {
		try {
			return localStorage.getItem(key);
		} catch {
			return null;
		}
	}

	#write(key, value) {
		try {
			if (value === null) localStorage.removeItem(key);
			else localStorage.setItem(key, value);
		} catch {
			// Storage can be unavailable (private mode, quota); stickers still work for this visit.
		}
	}

	#load() {
		let records = [];
		try {
			records = JSON.parse(this.#read(this.#pageKey)) || [];
		} catch {
			records = [];
		}
		this.#stickers = Array.isArray(records) ? records : [];
		this.#renderStickers();
	}

	#save() {
		this.#write(this.#pageKey, this.#stickers.length ? JSON.stringify(this.#stickers) : null);
		this.dispatchEvent(new CustomEvent("sticker-sheet:change", { bubbles: true, composed: true, detail: { stickers: this.stickers } }));
	}

	#onStorage = (e) => {
		if (e.key === this.#pageKey) this.#load();
		if (e.key === this.#modeKey && e.newValue) this.active = e.newValue === "on";
		if (e.key === this.#trayKey && e.newValue) this.minimized = e.newValue === "min";
	};

	/* Stickers */

	#renderStickers() {
		this.layer.replaceChildren();
		this.#elements.clear();
		for (const record of this.#stickers) this.#createStickerEl(record);
		this.#layout();
	}

	#createStickerEl(record) {
		const art = this.#artFor(record.type);
		if (!art) return null; // Unknown type (option removed); keep the record, draw nothing.
		const label = this.#options.get(record.type).label;
		const el = document.createElement("button");
		el.type = "button";
		el.className = "sticker";
		el.part = "sticker";
		el.dataset.uid = record.uid;
		el.setAttribute("aria-label", `${label} sticker. Drag or use arrow keys to move, Delete to remove.`);
		el.style.setProperty("--rot", `${record.rot || 0}deg`);
		el.append(art);
		this.layer.append(el);
		this.#elements.set(record.uid, el);
		return el;
	}

	#newRecord(type) {
		return {
			uid: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
			type,
			rot: Math.round(Math.random() * 24 - 12),
		};
	}

	add(type, clientX = window.innerWidth / 2, clientY = window.innerHeight / 2) {
		if (!this.#options.has(type)) return null;
		const record = this.#newRecord(type);
		this.#stickers.push(record);
		const el = this.#createStickerEl(record);
		el.style.zIndex = ++this.#z;
		this.#anchor(record, this.#place(el, clientX, clientY), clientY);
		this.#save();
		return el;
	}

	remove(uid) {
		const index = this.#stickers.findIndex((s) => s.uid === uid);
		if (index === -1) return;
		this.#stickers.splice(index, 1);
		this.#elements.get(uid)?.remove();
		this.#elements.delete(uid);
		this.#save();
	}

	clear(ask = false) {
		if (!this.#stickers.length) return;
		if (ask && !window.confirm("Remove all stickers from this page?")) return;
		this.#stickers = [];
		this.#renderStickers();
		this.#save();
	}

	/* Anchoring */

	// Pin a record to the content element under a viewport point.
	#anchor(record, clientX, clientY, fallbackEl = null) {
		let target = null;
		const hits = document.elementsFromPoint(clientX, clientY);
		for (const el of hits) {
			if (el === this || el.contains(this) || this.contains(el)) continue;
			target = el;
			break;
		}
		if (!target && hits.length === 0) target = fallbackEl; // Point is outside the viewport.

		const docEl = document.documentElement;
		record.px = (clientX + window.scrollX) / docEl.clientWidth;
		record.py = clientY + window.scrollY;
		record.anchor = null;
		delete record.fx;
		delete record.fy;

		const rect = target?.getBoundingClientRect();
		if (target && rect.width > 0 && rect.height > 0) {
			record.anchor = StickerSheet.cssPath(target);
			record.fx = +((clientX - rect.left) / rect.width).toFixed(4);
			record.fy = +((clientY - rect.top) / rect.height).toFixed(4);
		}
		record.px = +record.px.toFixed(4);
		record.py = Math.round(record.py);
	}

	#anchorElement(record) {
		if (!record.anchor) return null;
		try {
			return document.querySelector(record.anchor);
		} catch {
			return null;
		}
	}

	// Where a record's center sits right now, in viewport coordinates.
	#center(record) {
		const el = this.#anchorElement(record);
		const rect = el?.getBoundingClientRect();
		if (rect && rect.width > 0 && rect.height > 0 && record.fx != null) {
			return { x: rect.left + record.fx * rect.width, y: rect.top + record.fy * rect.height };
		}
		return {
			x: (record.px ?? 0.5) * document.documentElement.clientWidth - window.scrollX,
			y: (record.py ?? 0) - window.scrollY,
		};
	}

	#position(el, record, layerRect = this.layer.getBoundingClientRect()) {
		const { x, y } = this.#center(record);
		this.#place(el, x, y, layerRect);
	}

	// Keep a sticker's center far enough from the page's left and right edges that all of it stays on the page.
	#clampX(el, clientX) {
		const half = el.offsetWidth * 0.62; // Half the width, plus room for the tilt.
		const left = -window.scrollX;
		const right = document.documentElement.clientWidth - window.scrollX;
		if (right - left < half * 2) return (left + right) / 2;
		return Math.min(Math.max(clientX, left + half), right - half);
	}

	#place(el, clientX, clientY, layerRect = this.layer.getBoundingClientRect()) {
		const x = this.#clampX(el, clientX);
		el.style.left = `${x - layerRect.left}px`;
		el.style.top = `${clientY - layerRect.top}px`;
		return x;
	}

	#layout() {
		if (!this.active || !this.#ready) return;
		let layerRect = this.layer.getBoundingClientRect();
		const pageWidth = document.documentElement.clientWidth - (layerRect.left + window.scrollX);
		this.layer.style.width = `${Math.max(0, pageWidth)}px`;
		layerRect = this.layer.getBoundingClientRect();
		for (const record of this.#stickers) {
			if (this.#drag?.uid === record.uid) continue;
			const el = this.#elements.get(record.uid);
			if (el) this.#position(el, record, layerRect);
		}
	}

	#queueLayout = () => {
		if (this.#layoutQueued) return;
		this.#layoutQueued = true;
		requestAnimationFrame(() => {
			this.#layoutQueued = false;
			this.#layout();
		});
	};

	/* Dragging */

	#overTray(clientX, clientY) {
		if (this.minimized) return false;
		const r = this.tray.getBoundingClientRect();
		return clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom;
	}

	#onOptionClick = (e) => {
		const option = e.target.closest(".option");
		if (!option) return;
		if (this.#suppressClick) {
			this.#suppressClick = false;
			return;
		}
		const el = this.add(option.dataset.type);
		el?.focus({ preventScroll: true });
	};

	#onOptionPointerdown = (e) => {
		const option = e.target.closest(".option");
		if (!option || e.button !== 0) return;
		e.preventDefault(); // No text selection while dragging out a sticker.
		this.#suppressClick = false;
		option.setPointerCapture(e.pointerId);
		this.#drag = {
			kind: "new",
			pointerId: e.pointerId,
			type: option.dataset.type,
			startX: e.clientX,
			startY: e.clientY,
			dx: 0,
			dy: 0,
			el: null,
			record: null,
		};
	};

	#onStickerPointerdown = (e) => {
		const el = e.target.closest(".sticker");
		if (!el || e.button !== 0) return;
		e.preventDefault();
		el.focus({ preventScroll: true });
		el.setPointerCapture(e.pointerId);
		const r = el.getBoundingClientRect();
		const record = this.#stickers.find((s) => s.uid === el.dataset.uid);
		this.#drag = {
			kind: "move",
			pointerId: e.pointerId,
			uid: record.uid,
			record,
			el,
			startX: e.clientX,
			startY: e.clientY,
			dx: e.clientX - (r.left + r.width / 2),
			dy: e.clientY - (r.top + r.height / 2),
		};
		el.style.zIndex = ++this.#z;
		el.classList.add("lifted");
		this.tray.classList.add("dragging");
	};

	#onPointermove = (e) => {
		const drag = this.#drag;
		if (!drag || e.pointerId !== drag.pointerId) return;

		if (drag.kind === "new" && !drag.el) {
			if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 6) return;
			// Turn the press on a tray option into a new sticker that follows the pointer.
			drag.record = this.#newRecord(drag.type);
			drag.uid = drag.record.uid;
			drag.el = this.#createStickerEl(drag.record);
			drag.el.style.zIndex = ++this.#z;
			drag.el.classList.add("lifted");
			this.tray.classList.add("dragging");
			this.#suppressClick = true;
		}
		if (!drag.el) return;

		this.#place(drag.el, e.clientX - drag.dx, e.clientY - drag.dy);
		this.tray.classList.toggle("over", this.#overTray(e.clientX, e.clientY));
	};

	#onPointerup = (e) => {
		const drag = this.#drag;
		if (!drag || e.pointerId !== drag.pointerId) return;
		this.#drag = null;
		this.tray.classList.remove("dragging", "over");
		if (!drag.el) return; // A plain click on a tray option; the click handler adds it.

		drag.el.classList.remove("lifted");
		const dropOnTray = this.#overTray(e.clientX, e.clientY);

		if (drag.kind === "new") {
			if (dropOnTray) {
				drag.el.remove();
				this.#elements.delete(drag.uid);
			} else {
				this.#anchor(drag.record, this.#place(drag.el, e.clientX - drag.dx, e.clientY - drag.dy), e.clientY - drag.dy);
				this.#stickers.push(drag.record);
				this.#save();
				drag.el.focus({ preventScroll: true });
			}
			// Clear the flag after this event in case no click follows the drag.
			setTimeout(() => (this.#suppressClick = false));
			return;
		}

		if (dropOnTray) {
			this.remove(drag.uid);
			this.toggleButton.focus();
			return;
		}
		if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 2) return;
		this.#anchor(drag.record, this.#place(drag.el, e.clientX - drag.dx, e.clientY - drag.dy), e.clientY - drag.dy);
		this.#save();
	};

	#onPointercancel = (e) => {
		const drag = this.#drag;
		if (!drag || e.pointerId !== drag.pointerId) return;
		this.#drag = null;
		this.tray.classList.remove("dragging", "over");
		if (drag.kind === "new" && drag.el) {
			drag.el.remove();
			this.#elements.delete(drag.uid);
		}
		drag.el?.classList.remove("lifted");
		this.#layout();
	};

	/* Keyboard */

	#onStickerKeydown = (e) => {
		const el = e.target.closest(".sticker");
		if (!el) return;
		const uid = el.dataset.uid;
		const record = this.#stickers.find((s) => s.uid === uid);
		if (!record) return;

		if (e.key === "Delete" || e.key === "Backspace") {
			e.preventDefault();
			const stickers = [...this.layer.querySelectorAll(".sticker")];
			const next = stickers[stickers.indexOf(el) + 1] || stickers[stickers.indexOf(el) - 1];
			this.remove(uid);
			(next || this.toggleButton).focus({ preventScroll: true });
			return;
		}

		const step = e.shiftKey ? 20 : 4;
		const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
		const move = moves[e.key];
		if (!move) return;
		e.preventDefault();

		const { x, y } = this.#center(record);
		const ny = y + move[1];
		const nx = this.#place(el, x + move[0], ny);
		this.#anchor(record, nx, ny, this.#anchorElement(record));
		el.style.zIndex = ++this.#z;
		this.#save();
	};

	#onDocumentKeydown = (e) => {
		if (e.key === "Escape" && this.active && !this.#drag) {
			this.active = false;
		}
	};
}

if ("customElements" in window && !customElements.get(StickerSheet.tagName)) {
	customElements.define(StickerSheet.tagName, StickerSheet);
}
