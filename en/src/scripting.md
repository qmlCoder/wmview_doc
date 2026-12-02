# Running scripts

The program exposes its public API on the `window` object; a script is simply JavaScript code that calls these APIs directly.

## Script panel

- **Edit**: write code, import / save `.js` files, run
- **Reference**: API documentation, with tabs for `core` and each plugin; copy the whole document in one click

The editor supports TypeScript type hints (built-in `wmapi.d.ts`).

## Execution model

- `import` lines and comment lines starting with `//` are stripped, then the code runs as an async function, so you can `await` directly
- `import` is not supported; get everything you need from `window.wmapi_*`
- Results appear in the `Script` tab of the log panel: code, return value (green), errors (red)

## Main APIs

| Object | Purpose |
| --- | --- |
| `wmapi_cores` | Notifications, logging, loading hints, text I/O, open settings / documentation |
| `wmapi_files` | Current folder, file list, selection and multi-selection, load molecule |
| `wmapi_scene` | Molecular geometry, atom selection, add / read / write / copy objects, set scene color |
| `wmapi_editor` | Bond lengths / angles / dihedrals, atom coordinates, save gjf |
| `wmapi_wfana` | Atomic, bond, and spatial property calculations |
| `wmapi_script` | Run scripts, get the API documentation |
| `wmapi_market` / `wmapi_agent` | Plugin development guide / system prompt |

Example:

```js
// Select all atoms of the current molecule and print the atom count
const name = window.wmapi_scene.get_mole_name()
const geom = window.wmapi_scene.get_mole_geom(name)
window.wmapi_scene.set_atom_select(name, geom.map((_, i) => i))
window.wmapi_cores.add_reslog('demo', `${geom.length} atoms in total`)
return geom.length
```

## External calls

On desktop, startup opens a local HTTP service on `127.0.0.1` (the port is assigned randomly by the OS, so there are no conflicts), letting external programs or AI agents drive the running program directly:

- Port information is written to `%LOCALAPPDATA%\wmview\port.json` (`pid`, `port`, `root_fold`)
- `GET /ping` → returns `wmview.ok`
- `GET /get_apidoc` → returns the full API documentation
- `POST /run_script`, body `{"script": "<js>"}` → returns `{"success": true, "result": "..."}` or `{"success": false, "error": "..."}`

Notes:

- A single script runs for at most 30 seconds, one request at a time
- Scripts **must explicitly return a result with `return`**, and cannot use `import`
- Only the loopback address is bound; when multiple instances run side by side, `port.json` only keeps the last started instance
- The service is not started on mobile

Combined with `Install skill` in the `Chat` panel, you can hand this usage to external AI agents such as Codex or Claude so they can control wmview directly (see [Chat assistant](./chat-assistant.md)).
