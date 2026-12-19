# Velocity UI releases

The React package and CLI share `velocity-ui-labs`. The organization owns `@velocity-ui-labs/mcp`. Check the signed-in account with `npm whoami` and verify package permissions with `npm owner ls <package>`.

1. Update the version and changelog for each changed package. Run `npm run package:prepare`, `npm run typecheck` and `npm run mcp:smoke` at the repository root.
2. Run `npm pack ./packages/velocity-ui-labs` and `npm pack ./packages/velocity-mcp`. Review the archives, license files, CLI and exported modules. Test the server from the archive so it uses the bundled registry.
3. Publish the reviewed tarball with `npm publish <archive.tgz> --access public`. Complete npm verification in the browser.
4. Verify the public version, owner and archive integrity against the tested build. A temporary staging placeholder does not confirm installation availability.
