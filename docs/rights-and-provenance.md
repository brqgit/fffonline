# Rights and provenance

This audit documents repository evidence and gaps. The repository has no project-wide open-source license.

| Scope | Evidence | Pending |
| --- | --- | --- |
| Game and server code, tests and docs | Git history records commits under two author names. The earlier README describes GPT assistance. | Confirm the copyright holders, any employer or contractor rights, tool terms applicable to generated material, and upstream snippets before granting a license. Git authorship alone does not establish ownership. |
| `public/img/` and root favicons | The game includes rendered art and editable source graphics. Directory READMEs describe usage. | Record the creator, original source, generation provider and applicable terms if relevant, permission, and attribution for each asset or documented asset family. |
| `public/sfx/` | [Audio inventory](sfx_inventory.md) lists example filenames and collections. | Match each collection to its vendor or creator and verify the license permits redistribution as raw files. Permission to ship audio inside a game can differ from permission to redistribute source audio. |
| CodePen samples under `references/` | The ambient background, SVG wave and card carousel exports include local MIT notices and links to their authors. | Preserve the original notices. If code was ported into the game, trace the runtime copies and carry the applicable notices. Check separately referenced media or code. |
| Former Balatro card-burn sample | Its source described portions as derived from decompiled game shaders and referenced a game image on a wiki. The sample's local MIT notice did not establish rights to those upstream materials. | The sample was removed from the current tree. Prior Git versions still contain it. The independently licensed carousel under the same directory was retained. Review any runtime derivatives before licensing or redistribution. |
| npm dependencies and remotely loaded fonts | Dependencies are named in the lockfile. The browser page links to Google Fonts. | Preserve package notices when redistributing packages or bundles and check font terms before bundling local copies. |

Apply an OSI-approved license only to a clearly defined set of files once the relevant rights holders and applicable terms are confirmed. Keep media permissions separate where they differ. Unknown items need documented permission or a verifiable replacement.
