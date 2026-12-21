function findDuplicates(issues){const seen=new Map(),dup=[];for(const i of issues){const k=(i.summary||'').trim().toLowerCase().replace(/\s+/g,' ');if(!k)continue;if(seen.has(k))dup.push({key:i.key,duplicateOf:seen.get(k),summary:i.summary});else seen.set(k,i.key);}return dup;}
function staleIssues(issues,days,now){const cut=now-days*864e5;return issues.filter(i=>i.status!=='Done'&&new Date(i.updated).getTime()<cut).map(i=>i.key);}
module.exports={findDuplicates,staleIssues};
