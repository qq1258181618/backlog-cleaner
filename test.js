const {findDuplicates,staleIssues}=require('./src/logic');
const issues=[{key:'A-1',summary:'Fix login',status:'Open',updated:'2026-01-01'},{key:'A-2',summary:' fix  LOGIN ',status:'Open',updated:'2026-12-17'},{key:'A-3',summary:'Other',status:'Done',updated:'2026-01-01'}];
const d=findDuplicates(issues),s=staleIssues(issues,30,Date.parse('2026-12-18'));
console.log(JSON.stringify({d,s}));
if(d.length!==1||d[0].duplicateOf!=='A-1'||s.join()!=='A-1')process.exit(1);
console.log('PASS');
