# Open Human Body

An open-source 3D model of the human body that runs in a web browser. Switch layers on and off, search for a part by name, select it, and fly the camera anywhere, also inside the nose or the ear.

**Try it:** https://edwardansberg.github.io/open-human-body/

**Status: early.** The body can be explored, and it has gaps, listed below. Closing them, then moving body parts with muscle activity and animations such as walking, are the next goals; see the [roadmap](docs/roadmap.md).

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer and Git. The same commands work on Windows, macOS and Linux.

```
git clone https://github.com/edwardansberg/open-human-body.git
cd open-human-body
npm install
npm run dev
```

Then open the address that the last command prints, normally http://localhost:5173. The body model is part of the repository; nothing else is downloaded.

## What is in the model

1,893 named parts in six layers: skeleton, muscles, nervous system, vessels, organs and skin. Most of it is [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html) 4.0, a model of one adult male. The lobes of the lungs, the nerves of the trunk and the limbs and the spinal cord come from [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) and were moved to fit that body.

Where no open data exists, parts are drawn by hand and marked as schematic in the app: so far the middle and inner ear (eardrum, ossicles, cochlea, semicircular canals, auditory tube). They show a typical shape and place, not this body.

Nobody with anatomical training has reviewed the hand-made parts or the fit of the Z-Anatomy parts. Treat both as a careful sketch.

**The model is not complete.** Known to be missing, checked in the model's own index on 2026-12-01:

- the muscles of the face (around the eyes and the mouth, of the cheeks and the forehead) and the muscles of chewing (masseter, temporalis, pterygoids);
- the nerves of the face: the facial nerve, and of the trigeminal nerve everything but its branch to the eye;
- the thyroid and parathyroid glands, the parotid gland and the tonsils;
- most ligaments, joint capsules and menisci, and most tendons;
- the coverings of the brain and the spinal cord, of the heart and of the lungs;
- lymph vessels and nodes;
- the nails;
- anything of a female body.

This list is not complete either. A structure-by-structure audit against a standard list of the body is the current goal; see the [roadmap](docs/roadmap.md).

This is an educational model. It is not a medical device.

## For developers and AI agents

- `npm run check` runs the type check, the tests and a production build; `npm run smoke` serves that build and fetches every file.
- [docs/dev/architecture.md](docs/dev/architecture.md): how the app is put together and where to change what.
- [docs/dev/scripting-api.md](docs/dev/scripting-api.md): drive the running app from the browser console or a script.
- [docs/dev/add-a-place.md](docs/dev/add-a-place.md): add an entry to the "Places" list; the smallest complete change, good as a first one.
- [docs/dev/data-pipeline.md](docs/dev/data-pipeline.md): rebuild the model from the source data.
- [docs/data-sources.md](docs/data-sources.md): every download and tool with its source, size and licence.
- [AGENTS.md](AGENTS.md): how work is planned, checked and recorded in this repository.

## Licences

- Code and documents: [MIT](LICENSE).
- Body model data in `public/data/`: each source has a directory of its own for its model files and keeps its licence; the index beside them describes the parts of all sources. BodyParts3D is © The Database Center for Life Science, CC BY 4.0. The Z-Anatomy parts are CC BY-SA 4.0, share-alike: what you make from those files keeps that licence. See [DATA-LICENSE.md](DATA-LICENSE.md).
- The process documents in `docs/framework/` come from [Progress-Driven SDLC](https://github.com/edwardansberg/progress-driven-sdlc) and keep [their notice](docs/framework/LICENSE).
