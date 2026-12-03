# Custom runtime sprites
Add transparent square PNGs (256 × 256 recommended) named gem-0.png through gem-5.png. Colors: red, blue, green, yellow, violet, curse stone. Enable corresponding indices in `CUSTOM_SPRITES` in game.js. Bump the service-worker cache name after changes. The renderer falls back to original procedural cel-shaded gems if an image cannot load.
