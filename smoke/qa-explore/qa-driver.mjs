// Shim: the QA driver lives in Tool-Gremlin (one canonical copy, ~/Projects-local/Tool-Gremlin/driver/qa-driver.mjs).
// Run from this folder so Playwright resolves from this project. GREMLIN_DRIVER overrides the path.
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
await import(pathToFileURL(process.env.GREMLIN_DRIVER ?? path.join(os.homedir(), 'Projects-local/Tool-Gremlin/driver/qa-driver.mjs')).href);
