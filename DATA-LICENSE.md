# Licence of the Body Model Data

The files in `public/data/` are not covered by the MIT licence of the code. They are derived from BodyParts3D and keep its licence:

> BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International

- Source: BodyParts3D release 4.0, https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html
- Licence: Creative Commons Attribution 4.0 International, https://creativecommons.org/licenses/by/4.0/
- Licence statement of the source: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html

Changes made by this project: the source meshes were merged into named parts, converted to metres, simplified, given new normals and written as compressed glTF files with an index. The steps are in [`tools/data/build.mjs`](tools/data/build.mjs) and described in [docs/data-sources.md](docs/data-sources.md).

If you redistribute these files or anything made from them, keep the credit line above and say that you changed the data, if you did.
