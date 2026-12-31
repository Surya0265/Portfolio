# Suryaprakash B · Portfolio

This is a standalone export of version 15. The editable website is in `dist`. It uses plain HTML, CSS and JavaScript. All assets are bundled, and no npm install or build is required.

## Run on Windows

1. Extract the ZIP. In VS Code, choose **File → Open Folder** and select the folder containing this guide and the `dist` folder.
2. Choose **Terminal → New Terminal**. With Python 3 installed, run the following command.

   ```powershell
   py -m http.server 8000 --bind 127.0.0.1 --directory dist
   ```

3. Open [the local portfolio](http://127.0.0.1:8000/) in your browser. Keep the terminal open while you work.
4. Edit the files, save, and refresh the browser. Press **Ctrl+C** in the terminal to stop the server.

If Windows recognizes `python` instead of `py`, use `python` at the start of the same command. On macOS or Linux, use `python3`. You can also serve `dist/index.html` using the Live Server extension in VS Code.

Use a local web server so the browser can load the animation frames. Opening the HTML file directly from disk can prevent those requests.

## Play Byte Run

[Open the local game](http://127.0.0.1:8000/#arcade) after starting the server, or scroll to the game just above the contact section. Choose **Play game**. Press Space or the up arrow, click, or tap anywhere on the scene to jump. Each coin adds one point. Only collected coins count toward your score.

Use the pause button or press P to pause. The game pauses automatically when you scroll away or switch tabs. Your best score stays in this browser when local storage is available.

## Edit the site

| File inside dist | What to change |
| --- | --- |
| index.html | Introduction, links, projects, project details, skills, campus role history, internship dates, and contact information |
| style.css | Typography, colors, layout, responsive breakpoints, and transitions |
| main.js | Navigation, skill panels, project detail dialogs, and timeline interactions |
| machine.js | 3D geometry, materials, lighting, and WebGL shaders |
| scene.js | Camera motion, computer rotation, project transitions, particle effects, and fallback playback |
| byte-run.js | Pixel art, controls, obstacles, jump physics, scoring and local high score |
| surya.webp | Portrait with transparent background |
| thiruvalluvar.webp | Artwork for the Kural AI phone |
| Suryaprakash-B.pdf | Downloadable résumé |

Keep the fonts, license files, Lenis script, icon and animation assets alongside the HTML. The fallback renderer uses `workstation.webp`, `blink.webp`, `turntable.bin`, and `dolly.bin`. These contain pre-rendered views. Changes to the live 3D model do not regenerate them automatically.

## Hosting elsewhere

Use `dist` as the website root, with `index.html` at its top level. Upload everything in that folder, including the two binary animation files. No hosting credentials or private deployment configuration are included. Local edits do not update the hosted portfolio.

The site includes a portrait, contact information and a résumé. Review these before you make a public copy.
