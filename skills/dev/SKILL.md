---
name: dev
description: Set up, run, or verify the Screeny McScreenface app in this repository.
disable-model-invocation: true
---

# Screeny Studio development

Use this skill only when the current workspace is the Screeny McScreenface repository. Confirm that its `package.json` has the name `screeny-mcscreenface` before running project commands. If it is not this repository, explain that the user needs to open or clone the Screeny repository first; do not clone it or change the current workspace implicitly.

The app is a frontend-only React, TypeScript, and Vite project with fictional sample entries and original CSS-drawn screen concepts.

- Check that Node.js 18 or newer and npm are available.
- If `node_modules` is missing, install the locked dependencies with `npm ci`.
- To start the preview, run `npm run dev -- --host 127.0.0.1` in a visible terminal and report the local URL Vite prints. Keep the server running until the user asks to stop it.
- To verify a production build, run `npm run build`.
- Make only changes the user asks for. Keep sample entries fictional and screen illustrations original.
