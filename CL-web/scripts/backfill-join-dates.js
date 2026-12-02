'use strict';
/* ONE-OFF. Gives every EXISTING student in Connect > People a join date (publicProfiles/{uid}.joinedAt, ms) taken from
   their Firebase Auth account-creation time. People is ordered newest account first and shows a "New" badge for 7 days,
   so students who have not opened the app since the update would otherwise sit at the bottom with no date.

   - Only touches publicProfiles docs that exist and have no joinedAt yet (never overwrites one).
   - Skips uids that no longer exist in Firebase Auth.
   Safe to re-run.

   Run from functions-account/ (it has firebase-admin installed) with Admin credentials:
     cd functions-account && npm install
     GOOGLE_APPLICATION_CREDENTIALS=key.json node ../scripts/backfill-join-dates.js --dry
     GOOGLE_APPLICATION_CREDENTIALS=key.json node ../scripts/backfill-join-dates.js */
const path = require('path');
const admin = require(path.join(process.cwd(), 'node_modules', 'firebase-admin'));
admin.initializeApp({ projectId: 'cse-c-hub' });
const db = admin.firestore(), auth = admin.auth();
const dry = process.argv.includes('--dry');

(async () => {
  const docs = (await db.collection('publicProfiles').select('joinedAt').get()).docs;
  const need = docs.filter((d) => !(Number(d.get('joinedAt')) > 0)).map((d) => d.id);
  console.log(`${docs.length} public profiles, ${need.length} without a join date`);
  let done = 0, gone = 0, batch = db.batch(), n = 0;
  for (let i = 0; i < need.length; i += 100) {
    const res = await auth.getUsers(need.slice(i, i + 100).map((uid) => ({ uid })));
    gone += res.notFound.length;
    for (const u of res.users) {
      const ms = Date.parse(u.metadata.creationTime);
      if (!ms) continue;
      done++;
      if (dry) continue;
      batch.set(db.collection('publicProfiles').doc(u.uid), { joinedAt: ms }, { merge: true });
      if (++n === 400) { await batch.commit(); batch = db.batch(); n = 0; }
    }
  }
  if (!dry && n) await batch.commit();
  console.log(`${dry ? 'would set' : 'set'} ${done} join dates; ${gone} uids no longer in Auth skipped`);
})().catch((e) => { console.error(e); process.exit(1); });
