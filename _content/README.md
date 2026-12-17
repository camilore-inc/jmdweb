# Content packs (read by the Jax Max Delta app, 1.0.16 and later)

This folder is **not part of the website**. GitHub Pages does not publish
folders whose name starts with `_`, so nothing here appears on
jaxmaxdelta.com. The app downloads it directly from GitHub:

```
https://raw.githubusercontent.com/camilore-inc/jmdweb/main/_content/<pack>/
```

| Folder | Files |
| --- | --- |
| `racing_tips/` | `version.json`, `feed.jmdpack` (encrypted), `images/` |
| `track_data/` | `version.json`, `track_data.jmdpack` (encrypted) |

**Do not edit these files by hand.** The readable sources live in the private
app repository (`apps/jax_max_delta/content/`), and
`apps/jax_max_delta/tool/content_pack/content_pack.py publish --bump` seals
them and writes this folder. Then commit and push here. Phones check
`version.json` at launch and download a pack only when its version changed.

How it works, and what the encryption does and does not protect:
`docs/architecture/content-packs.md` in the app repository.
