# Changelog

All notable changes are documented here according to [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.1] - 2026-12-06

### Changed

- Declare all four MCP behavior hints for each tool and an explicit empty input schema for index status.
- Exercise all six tools and their advertised schemas and annotations through an MCP client.
- Advertise the plugin version during MCP initialization.

## [0.1.0] - 2026-12-04

First preview, a GitHub pre-release for testers (install with BRAT). Needs the Semantic Atlas plugin 0.1.0 or later in the same vault, on a computer. Not yet in the community directory.

### Added

- Extract the optional desktop MCP companion into its own repository, using the Semantic Atlas read API v1.
- Provide authenticated local MCP tools for indexed search, related notes, scoped note reads and human-reviewed edits.
- Add independent build, tests, community preflight and documentation.

[Unreleased]: https://github.com/SemanticAtlas/semantic-atlas-obsidian-mcp/compare/0.1.1...HEAD
[0.1.1]: https://github.com/SemanticAtlas/semantic-atlas-obsidian-mcp/compare/0.1.0...0.1.1
[0.1.0]: https://github.com/SemanticAtlas/semantic-atlas-obsidian-mcp/releases/tag/0.1.0
