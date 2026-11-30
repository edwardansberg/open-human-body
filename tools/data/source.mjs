// The one source of body data, and the exact files this project uses.
// Sizes are bytes; the checksums are SHA-256 of the files as downloaded on
// 2026-11-30. tools/data/fetch.mjs refuses a file that does not match.
export const SOURCE = {
  name: 'BodyParts3D',
  release: '4.0',
  publisher: 'Database Center for Life Science (DBCLS), via the Life Science Database Archive',
  homepage: 'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html',
  licence: 'CC BY 4.0',
  licenceUrl: 'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html',
  attribution: 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International',
  baseUrl: 'https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/',
  meshArchive: {
    file: 'isa_BP3D_4.0_obj_99.zip',
    bytes: 142717267,
    sha256: 'ac7d9ab0b3d75b4c75445f0f39e3782f309bbb321d2191f449773107ae504793',
  },
  tables: [
    { file: 'isa_parts_list_e.txt', bytes: 128086, sha256: 'ab7796deedd49205e77f3609a1cb8c53e2bbee14ecb5c9a6ca05227469780513' },
    { file: 'isa_element_parts.txt', bytes: 1142159, sha256: 'a3de74423f943b0d724ae8f59b3a817f87c423a544f8db98113b1980817cbeaf' },
    { file: 'isa_inclusion_relation_list.txt', bytes: 207664, sha256: '26e7d818e03a8c909fe09c561f38d0d513423c87681f9450a803bc38f5b07564' },
    { file: 'partof_parts_list_e.txt', bytes: 59351, sha256: '9224080557053e6f1322f1e13ab27f0ecde0db19bb3b505f0631afad230eeebd' },
    { file: 'partof_element_parts.txt', bytes: 651179, sha256: '3f5f6df1028eb122b30de77c711597b6bb8e5541658e5985859fd228adbf88ea' },
    { file: 'partof_inclusion_relation_list.txt', bytes: 91241, sha256: '1b40738270931e3c1d955ce34e0fce0d8d10d8c5ad543463e40b4b4c0243007c' },
  ],
};
