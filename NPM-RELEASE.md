# Managing Velocity UI Labs on npm

The package name is `velocity-ui-labs`. The local candidate is in `packages/velocity-ui-labs`. It is currently private and unpublished.

## Ownership

The npm account that first publishes the available unscoped name becomes its owner. Use your own npm account and enable two-factor authentication. Keep credentials and tokens out of this repository and chat. Additional maintainers can be granted access through npm’s package settings or `npm owner add USERNAME velocity-ui-labs`. Remove access with `npm owner rm USERNAME velocity-ui-labs`.

## Release

1. Run `npm view velocity-ui-labs` to check availability or inspect the current release. A 404 means no public package was found at that moment.
2. Run `npm login` in your terminal, then `npm whoami` to verify the account.
3. Finish the migration and review licenses, metadata and the tarball. Run `npm run package:verify` from the repository root.
4. When you approve a public release, remove the `private` flag from `packages/velocity-ui-labs/package.json`, choose the version and verify again. From that directory run `npm publish --access public` and complete npm’s authentication prompts.
5. Check `npm view velocity-ui-labs` and `npm owner ls velocity-ui-labs` after publication.

Each published version is immutable. For updates, bump the version, update the changelog and verify before publishing. The default dist-tag is `latest`. Use `npm publish --access public --tag next` for a prerelease when appropriate.

One npm package currently exposes multiple component subpaths. Consumers install once and can import `velocity-ui-labs/button`, `velocity-ui-labs/dialog` or `velocity-ui-labs/blocks`. These subpaths share the package’s version and ownership. Separately published packages would need distinct names, versions and ownership setup.
