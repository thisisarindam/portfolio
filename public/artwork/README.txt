HOW TO REPLACE DEMO PLACEHOLDER ARTWORK WITH YOUR OWN FILES
============================================================

1. Export your approved, non-confidential artwork as JPG, PNG, or WebP
   (recommended width: 1400px to 1800px, compressed for fast web loading).

2. Place the files inside this folder:
   public/artwork/
   For example:
   public/artwork/chest-tee-front.jpg
   public/artwork/botanical-repeat.jpg
   public/artwork/cad-flat-01.png

3. Open src/data/portfolio.ts and update the matching project:
   - Set coverImageSrc: "/artwork/chest-tee-front.jpg"
   - Set coverImageAlt: "Short description of the artwork"
   - Set isPlaceholder: false
   - Inside plates[], set imageSrc and imageAlt for each plate you replace.

4. To replace the placeholder resume PDF:
   - Save your final CV as public/Arindam-Maity-Resume-Placeholder.pdf
     (or save with a new name and update resumePath in src/data/portfolio.ts).
   - Set isResumePlaceholder: false and resumeLabel: "Download resume (PDF)".

Important: Never commit confidential employer artwork, internal PO sheets,
credentials, or third-party designs without permission.
