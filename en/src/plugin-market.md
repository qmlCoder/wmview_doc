# Plugin marketplace

The core application keeps only essential features; extensions are provided as plugins. Plugins use the program's capabilities through the public API on `window`, and their code lives under `plugs/` in the program's root directory.

## Installing and updating

The `Marketplace` page of the `Plugin` panel fetches the plugin list from a remote server:

- Click `Install`: automatically download and extract into `plugs/`; effective immediately, no restart needed
- When an installed plugin has a new version, the button becomes `Update`; updates are also effective immediately
- `Delete`: delete the plugin directory under `plugs/` and remove it from the current session

Plugin directory names look like `wmview.xxx`, with `index.js` as the entry point.

> [!CAUTION]
> Updating the main program may make breaking changes to the underlying API, which can break plugins that depend on the old API. In that case you can downgrade the main program or wait for a plugin update.

## Developing plugins

The `Development guide` page provides the plugin interface documentation, example code, and two ready-to-copy components, `Panel-Group.vue` / `Panel-Item.vue`.

Local development workflow:

1. Turn on `Connect plugin dev server`
2. Start the dev server in your plugin project (default `localhost:3001`); an `xxx@dev` entry with a blue ring appears in the sidebar
3. After changing code, press `ctrl+r` to reload the interface

For Android, run `adb reverse tcp:3001 tcp:3001` first.

The ring color around sidebar entries indicates the source: gray for built-in plugins, green for installed plugins, blue for plugins in development.
