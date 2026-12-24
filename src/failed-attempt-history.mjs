// Failed attempts confer no completion/award/eligibility. Exact current loss remains
// replayable until its canonical retry. After that the only historical information
// retained is a non-authoritative count. Secured receipts are never compacted.
export const validArchivedAttempts=s=>s.archivedAttemptCount===undefined||Number.isSafeInteger(s.archivedAttemptCount)&&s.archivedAttemptCount>=0&&s.archivedAttemptCount<=Number.MAX_SAFE_INTEGER-s.attempts.length;
export const totalAttempts=s=>(s.archivedAttemptCount??0)+s.attempts.length;
export const sameArchiveCount=(a,b)=>(a.archivedAttemptCount??0)===(b.archivedAttemptCount??0);
export function archiveFailedAttempts(s){if(!validArchivedAttempts(s))throw Error('Invalid failure count');s.archivedAttemptCount=totalAttempts(s);s.attempts=[];}
