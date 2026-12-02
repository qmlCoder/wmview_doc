# Common errors

## The program closes immediately on startup

On Windows this is most likely a missing **WebView2 runtime**; install it and the program starts normally.

## File reading fails or the program closes after clicking a file

This means the file failed to parse. First check that the file itself is complete and correctly formatted; if the file is fine, report it to the developer for investigation.

## Controls or interface display incorrectly

After window resizing or switching monitors, the view may be stretched; go to `Settings / Basic settings` and click `Fix canvas`. If the whole interface is too large or too small, adjust `Interface zoom`.

## Garbled Chinese text (output of Windows command-line programs)

The program decodes the output of external programs using GBK. If your program outputs UTF-8, the log may show garbled text; this does not affect execution.

## Plugin unavailable

Main program updates may have changed the API a plugin depends on. You can downgrade the main program, or wait for the plugin to be updated and update it in the `Plugin` panel.

## AI assistant does not respond or reports errors

- Check that the network can reach `www.wmview.xyz`
- Requests time out after about 5 minutes; wait if the model is slow
- Code execution failures are retried automatically; if failures continue, an error message is shown — try rephrasing the question
