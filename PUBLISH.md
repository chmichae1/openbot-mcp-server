# Publishing Checklist

## Pre-publish

- [ ] Test locally: `node test.mjs`
- [ ] Verify package.json version
- [ ] Check LICENSE file
- [ ] Review README examples
- [ ] Test with actual MCP client

## Publish to npm

```bash
# Login to npm (first time)
npm login

# Dry run
npm publish --dry-run

# Publish
npm publish --access public
```

## Post-publish

- [ ] Test installation: `npx @chmichae1/openbot-mcp-server --help`
- [ ] Update GitHub README
- [ ] Create GitHub release
- [ ] Share on OpenBot community

## Version Updates

```bash
# Patch (bug fixes)
npm version patch

# Minor (new features)
npm version minor

# Major (breaking changes)
npm version major

# Then publish
npm publish
```

## Package Size

Keep package lean:
- No dependencies (uses only Node.js stdlib)
- Source files only in `src/`
- Examples separate in `examples/`
