# strand-frozen-in-time

A 3D piece of London you can walk, fly or tour, from St Mary le Strand to Trafalgar Square and the National Gallery. It runs in a browser and in VR.

**Open it:** https://jerodkdunn.github.io/strand-frozen-in-time/

On a Quest, open that address in the headset's browser and choose **VR**. Left stick moves, right stick turns and climbs, A or X plays the tour, B or Y goes to the next stop, and the trigger changes the light.

The page is plain files with no build step. Any static host with https works. To run it locally:

```bash
python3 -m http.server 8000
```

## Credits

- Buildings and streets: © OpenStreetMap contributors, through Overture Maps (ODbL).
- Rendering: three.js (MIT).
- Landmarks are modelled by hand. Other façades are generated in a fitting style, so their detail is a likeness, not a record.
