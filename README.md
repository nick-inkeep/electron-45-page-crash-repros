# Two small pages that end the page process in Electron 44 and 45

- `click/`: one click on text whose box hides its content (`content-visibility: hidden`) when it gets focus.
- `accessibility/`: with accessibility on, a script removes a `<span>` from a `content-visibility: auto` block that has been scrolled off screen.

Start one with `npx electron@45.8.2 .` in its folder. The workflow `Count crashed pages` starts each page ten times in Electron 41, 43, 44, 45 and 46 on Linux, Windows and macOS, and in Chrome 156, 158 and 160 on Linux, and counts.

Everything here is synthetic.
