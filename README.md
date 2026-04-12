# PassportGrid
**A completely static, client-side 4×6 passport photo grid generator.**

[Live Demo](https://vibedemoshow.github.io/passport-photo-grid/)

## Features
* **100% Privacy by Design:** No images are ever uploaded to a server. All image handling, cropping, and grid generation logic executes entirely within your browser using the HTML5 Canvas API.
* **100% Static:** The application is completely backend-free. It consists only of minimal HTML, CSS, and JS layers.
* **Perfect 6×4 Prints:** Tame the expensive pharmacy passport photo industry by securely translating your raw iOS/Android 2×2 portrait into a perfect 6×4 grid ready for inexpensive 10¢ printing. Generates 3 columns by 2 rows with a fully integrated HD 300DPI export.
* **Premium User Interface:** Uses modern CSS features out of the box — including glassmorphism layouts, CSS variables, and ambient dynamic backgrounds.
* **Cutting Guides Toggle:** Easily turn on grid guidelines to ensure perfectly straight cuts when your photo is printed.

## Technical Details

**No build steps, no dependencies.** 
To modify or run the project locally, just serve the directory over an HTTP server. For example:
```bash
npx http-server -p 8080 -c-1
```

### File Structure
- `index.html` - The static DOM structure, typography setup, and responsive flex/grid layouts.
- `style.css` - UI Design semantics (glassmorphism tokens, dark-mode variables, fluid transitions).
- `app.js` - Client-side File API reader, `CanvasRenderingContext2D` manipulation logic.

## Usage Guide
1. Obtain an official compliant 2×2 digital portrait photo (we suggest the U.S. State Department photo tool).
2. Upload it to the page area.
3. Preview the dimensions and grid guides.
4. Download the generated 4×6 export sheet to your local device.
5. Print it essentially anywhere that processes cheap 4×6 prints (e.g. CVS, Walgreens, Amazon Prints, Walmart).
