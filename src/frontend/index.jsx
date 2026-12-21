import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Text, Heading, Stack } from '@forge/react';
import { invoke } from '@forge/bridge';
const App = () => {
  const [r,setR]=useState(null);
  useEffect(()=>{invoke('getReport').then(setR).catch(e=>setR({error:String(e)}));},[]);
  if(!r) return <Text>Scanning backlog…</Text>;
  if(r.error) return <Text>Error: {r.error}</Text>;
  return (<Stack space="space.200">
    <Heading>Backlog Cleaner</Heading>
    <Text>Scanned {r.total} issues. Duplicates: {r.duplicates.length}. Stale (30+ days, not Done): {r.stale.length}.</Text>
    {r.duplicates.map(d=><Text key={d.key}>{d.key} duplicates {d.duplicateOf}: {d.summary}</Text>)}
    {r.stale.map(k=><Text key={k}>Stale: {k}</Text>)}
  </Stack>);
};
ForgeReconciler.render(<React.StrictMode><App/></React.StrictMode>);
