# Add a Place

A place is an entry in the "Places" list: a named camera position, optionally with layers to switch on or off and something to select. Places are data in `src/content/places.ts`; adding one needs no other code.

## Steps

1. Start the app: `npm run dev`, and open the printed address.
2. Decide which kind of place it is.
   - It frames a part or a set from outside. Find the id with the search field (the panel shows "Id"), then run in the browser console:
     ```js
     JSON.stringify(ohb.boundsOf('FMA7088'));
     ```
     Use the result as `fit.min` and `fit.max`. `fit.direction` points from the thing towards the camera: `[0, 0, 1]` is from the front, `[1, 0, 0]` from the body's left, `[0, 1, 0]` from above.
   - It is a spot inside the body. Move the camera there by hand (fly mode helps), then run:
     ```js
     JSON.stringify(ohb.getView());
     ```
     Use the result as `view`.
3. Add an entry to `PLACES` in `src/content/places.ts`:
   ```ts
   {
     id: 'left-knee',                  // unique, lower case with hyphens
     name: 'Left knee',                // shown in the list
     about: 'Bones of the knee joint', // one short line under the name
     fit: { min: [0.04, 0.42, 0.02], max: [0.15, 0.56, 0.13], direction: [0.4, 0.1, 1] },
     layers: ['skeleton'],             // switched on when the place opens
     hide: ['skin'],                   // optional: switched off, because they block the view
     select: 'FMA24475',               // optional: selected, with the rest see-through
     mode: 'orbit',                    // 'fly' for a spot inside a cavity
   },
   ```
4. Run `npm run check` and `npm run smoke`. The tests check ids, the layer names in `layers` and `hide`, that `select` names a part or set that exists, and that each place has either `fit` or `view`.
5. Open the place in the app and look at it in a wide window and in a narrow one, 380 by 719 pixels; the [handbook](handbook.md) says how to look with a browser and without one, and what to hand over.

## Tips

- Inside a cavity, check that the camera is in free space: scroll back a little; if the picture changes at once, the camera was inside a wall.
- A place that needs to see through the body should use `select`, not a list of hidden layers: the selection stays solid and the rest turns see-through.
- Coordinates are metres: x to the body's left, y up from the floor, z to the front. The body is about 1.72 tall.
