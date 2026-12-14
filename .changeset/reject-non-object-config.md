---
'serve': patch
---

Reject `null` and arrays at the top level of configuration files. Previously, `null` and `[]` could cause `serve` to use a fallback configuration or the default directory.
