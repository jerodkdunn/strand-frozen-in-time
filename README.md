# strand-frozen-in-time

A 3D piece of London you can walk, fly or tour, from St Mary le Strand to Trafalgar Square and the National Gallery. It runs in a browser and in VR.

**Open it:** https://jerodkdunn.github.io/strand-frozen-in-time/

On a Quest, open that address in the headset's browser and choose **Enter VR**. No controllers are needed:

- The tour starts by itself. Pinch anywhere to pause or play it.
- Glance down for the panel. Touch a button, pinch it, or just keep looking at it.
- When walking, point at the ground and pinch to go there. Or pinch, hold and move your hand to travel.

The page is plain files with no build step. Any static host with https works. To run it locally:

```bash
python3 -m http.server 8000
```

## Credits

- Buildings and streets: © OpenStreetMap contributors, through Overture Maps (ODbL).
- Rendering: three.js (MIT).
- Landmarks are modelled by hand. Other façades are generated in a fitting style, so their detail is a likeness, not a record.
- Shop names and positions come from Overture places data, so some may be out of date. Shopfronts, hotels and signs are likenesses. Names and marks belong to their owners, who have no connection with this project.
