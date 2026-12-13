STROMBERG CHRISTMAS: strombergxmas.com
=======================================

This is a plain static website: no server code, no build step, no database.
Upload everything in this folder to your web host's root folder so that
index.html sits at https://strombergxmas.com/index.html

Easy hosting options (all free for a site like this):
  • Netlify Drop: drag this folder onto app.netlify.com/drop, then add your
    domain under Domain settings.
  • GitHub Pages / Cloudflare Pages / Vercel: upload the folder, then point
    your domain at it.
  • Your domain registrar's own hosting: upload the files with their file manager.

FILES
  index.html            Home page with links to everything
  connections.html      Christmas Connections game
  puzzles.js            The Connections puzzles. EDIT THIS to write your own!
  jingle-words.html     Wordle Wonderland: guess the Christmas word
  gift-tower.html       Arcade: stack presents as high as you can
  ornament-smash.html   Arcade: slingshot snowballs at the ornaments
  snow-globe.html       Toy: shake-and-swirl snow globe (tilt works on phones)
  jingle-machine.html   Toy: sleigh-bell beat sequencer, with shareable links
  art.js, art/          Hand-drawn art goes in the art folder (see ART-GUIDE.txt)
  styles.css, snow.js   Shared look and falling-snow background

CUSTOMIZING
  • Connections puzzles: open puzzles.js in any text editor. Each puzzle has
    4 groups of 4 words, ordered from easiest (level 0) to hardest (level 3).
    You can add a 4th or 5th puzzle by copying a block.
  • Welcome text: it's near the top of index.html.

Scores and puzzle progress are saved in each visitor's own browser.
Sound needs a tap first (browser rule), and on iPhone the ring/silent
switch has to be off.
