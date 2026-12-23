import test from 'node:test';
import assert from 'node:assert/strict';
import {validDate,nextDay,proposedDays} from './bulk-calendar.mjs';
test('dates are real calendar dates including leap days',()=>{
 assert.equal(validDate('2028-02-29'),true);
 assert.equal(validDate('2027-02-29'),false);
 assert.equal(validDate('2026-13-01'),false);
 assert.equal(nextDay('2026-12-31'),'2027-01-01');
});
test('14 articles are booked as seven days of two',()=>{
 const d=proposedDays(14,'2027-01-04',new Map(),Date.parse('2027-01-01T00:00:00Z'));
 assert.deepEqual(d,['2027-01-04','2027-01-04','2027-01-05','2027-01-05','2027-01-06','2027-01-06','2027-01-07','2027-01-07','2027-01-08','2027-01-08','2027-01-09','2027-01-09','2027-01-10','2027-01-10']);
});
test('previously booked days are skipped without double-booking',()=>{
 const busy=new Map([['2027-01-04',1],['2027-01-05',2]]);
 const d=proposedDays(5,'2027-01-04',busy,Date.parse('2027-01-01T00:00:00Z'));
 assert.deepEqual(d,['2027-01-04','2027-01-06','2027-01-06','2027-01-07','2027-01-07']);
 assert.deepEqual([...busy.values()],[2,2,2,2]);
});
test('past or imminent 7 AM JST slots are skipped',()=>{
 const d=proposedDays(2,'2027-01-04',new Map(),Date.parse('2027-01-03T22:00:00Z'));
 assert.deepEqual(d,['2027-01-05','2027-01-05']);
});
test('invalid or oversized groups cannot be scheduled',()=>{
 assert.throws(()=>proposedDays(15,'2027-01-04',new Map()));
 assert.throws(()=>proposedDays(7,'2027-02-30',new Map()));
});

test('7 AM JST is available before the one-minute cutoff',()=>{
 assert.deepEqual(proposedDays(1,'2027-01-04',new Map(),Date.parse('2027-01-03T21:58:00Z')),['2027-01-04']);
});
