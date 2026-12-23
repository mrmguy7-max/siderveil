/** Shared public text policy; diagnostics report names only, never matched contents. */
const textExt=/\.(?:mjs|js|css|html|json|webmanifest|svg|md|txt|ya?ml)$/i;
const credentials=/(?:-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{25,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[A-Z0-9]{16}|ASIA[A-Z0-9]{16}|xox[baprs]-[A-Za-z0-9-]{10,}|sk-(?:proj-|live-|test-)?[A-Za-z0-9_-]{30,}|(?:api[_-]?key|access[_-]?token|client[_-]?secret|password)["']?\s*[:=]\s*["'][^"'\s]{18,}["'])/i;
const privatePath=/(?:[A-Z]:[\\/]Users[\\/]|\/(?:home|Users)\/[^/\s]+\/|history[-_ ]map|(?:Context[-_ ]Ledger|dream[-_ ]notes)|\.ssh[\\/]|\.aws[\\/])/i;
const remote='(?:https?:|//|file:|javascript:)';
export const compareAscii=(a,b)=>a<b?-1:a>b?1:0;
export function inspectPublicText(name,bytes){
 if(name==='vendor/phaser.min.js'||(!textExt.test(name)&&!['.gitattributes','.gitignore'].includes(name)))return;
 const text=typeof bytes==='string'?bytes:bytes.toString('utf8');
 const fail=reason=>{throw Error(reason+' in '+name)};
 if(text.includes('\r'))fail('Noncanonical text newline');
 if(credentials.test(text))fail('Potential credential');
 if(privatePath.test(text))fail('Potential private path');
 if(name.endsWith('.svg')&&/(?:<script\b|<foreignObject\b|\bon\w+\s*=|\b(?:href|xlink:href)\s*=\s*["'](?:https?:|\/\/|file:|javascript:|data:))/i.test(text))fail('External/active SVG content');
 if(/\.(?:css|svg|html)$/i.test(name)){
  if(new RegExp('(?:url\\s*\\(\\s*["\\\']?\\s*|@import\\s+["\\\']\\s*)'+remote,'i').test(text))fail('External CSS resource');
 }
 if(name==='index.html'&&new RegExp('\\b(?:src|href|action|poster)\\s*=\\s*["\\\']?\\s*'+remote,'i').test(text))fail('External entry resource');
 if(name.startsWith('src/')&&/\b(?:import\s*(?:\(|[^;\n]*?from\s*)|new\s+(?:Shared)?Worker\s*\(|fetch\s*\()\s*["']\s*(?:https?:|\/\/|file:)/i.test(text))fail('Remote runtime resource');
}
const rootNames=new Set(['.gitattributes','.gitignore','README.md','LICENSE','LICENSE.md','package.json','package-lock.json','release-manifest.json','index.html','manifest.webmanifest']);
const publicTools=new Set(['tools/build.mjs','tools/serve.mjs','tools/lint.mjs','tools/release-check.mjs','tools/source-hygiene.mjs','tools/independent-expectation-receipt.mjs','tools/public-export.mjs','tools/pages-release-guard.mjs','tools/public-text-policy.mjs']);
const prohibited=/(?:^|[\/_-])(?:holdout|ledger|credential|secret|test-results|evidence|private|backup|\.env|journal)(?:[\/_\.-]|$)/i;
export function isPublicSourcePath(n){
 return !prohibited.test(n)&&!n.split('/').includes('..')&&(rootNames.has(n)||publicTools.has(n)||/^src\/[a-z0-9_.-]+$/i.test(n)||/^assets\/[a-z0-9_/-]+\.(?:png|webp|svg|json|mp3)$/i.test(n)||/^vendor\/(?:phaser\.min\.js|PHASER-LICENSE\.md|EVENTEMITTER3-LICENSE\.md)$/i.test(n)||/^tests\/[a-z0-9_.-]+\.test\.mjs$/i.test(n)||/^tests\/release-[a-z0-9_.-]+\.mjs$/i.test(n)||/^\.github\/workflows\/[a-z0-9_.-]+\.ya?ml$/i.test(n));
}
