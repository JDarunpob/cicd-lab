Write a Node 20 CommonJS module src/findClashes.js that exports findClashes(sessions).
It uses hasClash(a, b) from ./clash and returns every pair of sessions that clash.
Also write test/findClashes.test.js with node:test, one test per acceptance criterion:
1. No sessions -> empty list
2. Two overlapping sessions in the same room -> exactly one pair
3. Back-to-back sessions (09:00-10:00 and 10:00-11:00) -> no pair
4. Each clashing pair appears only once (A-B, not also B-A)
