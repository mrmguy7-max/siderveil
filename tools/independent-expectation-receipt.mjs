/** Private runner custody: caller provides exact immutable expectation script and
 * its independently preapproved digest; no private holdout path in public CI. */
import {readFile} from 'node:fs/promises';import {createHash} from 'node:crypto';import {spawnSync} from 'node:child_process';import {resolve} from 'node:path';import assert from 'node:assert/strict';
const [runner,expected,candidate]=process.argv.slice(2);assert(runner&&/^[a-f0-9]{64}$/i.test(expected)&&candidate,'Usage: private runner path, SHA256, candidate root');
const sha=createHash('sha256').update(await readFile(resolve(runner))).digest('hex');assert.equal(sha,expected.toLowerCase(),'Independent runner digest mismatch');
const r=spawnSync(process.execPath,[resolve(runner),resolve(candidate)],{stdio:'inherit',cwd:resolve(candidate)});if(r.error)throw r.error;assert.equal(r.status,0,'Independent expectation runner failed');console.log(JSON.stringify({independentRunnerSha256:sha,exitCode:r.status})); // does not by itself certify test content
