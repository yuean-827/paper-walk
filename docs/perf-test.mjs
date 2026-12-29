const list = await (await fetch('http://127.0.0.1:9222/json')).json();
const page = list.find(t => t.type === 'page' && t.url.includes('5173'));
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let seq=0; const pending=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}};
const send=(method,params={})=>new Promise(res=>{const id=++seq;pending.set(id,res);ws.send(JSON.stringify({id,method,params}));});
const ev=async x=>(await send('Runtime.evaluate',{expression:x,returnByValue:true})).result.result.value;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
for (let i=0;i<5;i++){ await wait(2000); console.log('t='+((i+1)*2)+'s', await ev(`JSON.stringify({tiles:__paperWalk.tiles, fps:+__paperWalkStats.fps.toFixed(1), ms:+__paperWalkStats.ms.toFixed(2), calls:__paperWalkStats.calls, tilt:__paperWalk.tilt.enabled})`)); }
ws.close();
