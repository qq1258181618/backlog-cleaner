import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
function findDuplicates(issues){const seen=new Map(),dup=[];for(const i of issues){const k=(i.summary||'').trim().toLowerCase().replace(/\s+/g,' ');if(!k)continue;if(seen.has(k))dup.push({key:i.key,duplicateOf:seen.get(k),summary:i.summary});else seen.set(k,i.key);}return dup;}
function staleIssues(issues,days,now){const cut=now-days*864e5;return issues.filter(i=>i.status!=='Done'&&new Date(i.updated).getTime()<cut).map(i=>i.key);}
const resolver = new Resolver();
resolver.define('getReport', async () => {
  const res = await api.asApp().requestJira(route`/rest/api/3/search/jql?jql=ORDER%20BY%20updated%20ASC&fields=summary,status,updated&maxResults=100`);
  const data = await res.json();
  const issues = (data.issues||[]).map(i=>({key:i.key,summary:i.fields.summary,status:i.fields.status&&i.fields.status.name,updated:i.fields.updated}));
  return { total: issues.length, duplicates: findDuplicates(issues), stale: staleIssues(issues,30,Date.now()) };
});
export const handler = resolver.getDefinitions();
