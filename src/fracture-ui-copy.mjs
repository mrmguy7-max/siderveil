// Fracture-only presentation helpers; these do not read or write progress.
export function parsePracticeCode(raw){if(typeof raw!=='string'||! /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw.trim()))return null;const n=Number(raw);return Number.isSafeInteger(n)&&n>=0&&n<=4294967295?n:null;}
export const nounFor=(n,singular,plural=singular+'s')=>n===1?singular:plural;
export const countLabel=(n,singular,plural=singular+'s')=>`${n} ${nounFor(n,singular,plural)}`;
