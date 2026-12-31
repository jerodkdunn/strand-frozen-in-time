# strand-frozen-in-time

A 3D piece of London you can walk, fly or tour, from St Mary le Strand to Trafalgar Square and the National Gallery. It runs in a browser and in VR.

**Open it:** https://jerodkdunn.github.io/strand-frozen-in-time/

On a Quest, open that address in the headset's browser and choose **Enter VR**. No controllers are needed:

- The tour starts by itself. Pinch with your right hand to pause or play it.
- **Menu:** hold a pinch with your left hand, slide to a button and let go. Let go anywhere else to close it.
- **Move:** pinch with your right hand, hold and push. A nudge creeps, a full push flies, and the first half of the push stays slow for exact flying. A white dot marks where you started: come back to it to stop. The menu sets flying speed to Slow, Medium or Fast. When walking, pinch at the ground to go there.
- The menu can swap hands, and has a comfort setting that darkens the edges of your view while you move.
- **View in 3D:** shows this same page with real depth, hung in your own room. Grab the two joysticks in front of it: left moves you, right turns your head, and pulling it back looks up. Point and pinch to click, and pinch and drag to look around. Bring it close and you can touch it. Pinch the bar below it to move it, or a corner to resize it. **Step inside** puts you in the street.
- With no hands in view, or with controllers, a panel sits by your left hip instead. Look at a button to press it, or use the trigger.

The page is plain files with no build step. Any static host with https works. To run it locally:

```bash
python3 -m http.server 8000
```

## Credits

- Buildings and streets: © OpenStreetMap contributors, partly through Overture Maps (ODbL).
- Wall heights, roof shapes, fly towers, tree heights and ground: National LiDAR Programme, © Environment Agency, Open Government Licence v3.0, flown 2020 to 2022. Anything built or demolished since then may differ.
- Street photographs by Panoramax contributors (CC BY-SA 4.0) were used only as reference for some fronts. None are included here.
- Rendering: three.js (MIT).
- Landmarks are modelled by hand. Other façades are generated in a fitting style, so their detail is a likeness, not a record.
- Shop names and positions come from OpenStreetMap and Overture places data, so some may be out of date. Shopfronts, hotels and signs are likenesses. Names and marks belong to their owners, who have no connection with this project.
