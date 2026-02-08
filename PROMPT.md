this is a vicinae extension, vicinae is a launcher for linux that uses extensions in i similar way to raycast i want you to write a extension full of no-view commands to controll the Dank Material Shell using ipc calls the commands should include:

- Open DMS "apps" like any other app
  - Settings
  - Notes
  - Welcome Screen
- directly open specific Settings pages 
  - Network
  - Time & Weather
  - Dankbar Settings
  - Dock Settings
  - Display Config
  - Printers
  - Lock Screen
  - Power
  - Plugins
  - Comand names should follow this pattern
    - DMS [NAME] Settings
      - DMS Network Settings
- Toggle Light/Dark theme
- Toggle Night Mode
- Toggle Keep Awake
- Use DMS's lock command
  - command name: DMS Lock Session

here is the link to the wiki where all ipc commands are documented: https://raw.githubusercontent.com/AvengeMedia/DankLinux-Docs/refs/heads/master/versioned_docs/version-1.2/dankmaterialshell/keybinds-ipc.mdx


to test your implementation for errors use this command:
```bash
npm run build
```
