# Release handoff

1. Generate and verify each platform package in the game repository. Do not list a platform until its package has passed the relevant device check.
2. Upload packages and their SHA-256 files to `romajs/game-downloads` in a release tagged `mojo-latest`.
3. Use the filenames documented in the site README. The page reads the public release API and turns on buttons only when a matching asset exists.
4. Add Windows or other platforms only after the game build and device are supported and tested. The site can take another entry in `EXPECTED_ASSETS` when that work is ready.

Game build and upload automation is not included in this site starter. Keep it with the game build specifications so the release workflow can call the verified packaging targets rather than reimplement them.
