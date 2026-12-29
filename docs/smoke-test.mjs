// 端到端冒烟测试（Chrome DevTools Protocol）：行走、点击、折叠回弹、聊天、性能
const list = await (await fetch('http://127.0.0.1:9222/json')).json();
const page = list.find((t) => t.type === 'page' && t.url.includes('5173'));
if (!page) throw new Error('no page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let seq = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
};
const send = (method, params = {}) => new Promise((res) => {
  const id = ++seq; pending.set(id, res);
  ws.send(JSON.stringify({ id, method, params }));
});
const ev = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.text);
  return r.result.result.value;
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

console.log('初始状态:', await ev(`JSON.stringify({pos:__paperWalk.position, tiles:__paperWalk.tiles, stats:__paperWalkStats})`));

// WASD 前进 1.6s
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'w', code: 'KeyW', windowsVirtualKeyCode: 87 });
await wait(1600);
await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'w', code: 'KeyW', windowsVirtualKeyCode: 87 });
console.log('WASD 后:', await ev(`JSON.stringify({pos:__paperWalk.position, stats:__paperWalkStats})`));

// 点击地面行走（画面中下部）
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 800, y: 640, button: 'left', clickCount: 1 });
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 800, y: 640, button: 'left', clickCount: 1 });
await wait(1200);
console.log('点击后:', await ev(`JSON.stringify({pos:__paperWalk.position})`));

// 折叠状态抽样：展开过冲 / 身后折平
console.log('地块状态抽样:', await ev(`(()=>{const s=__paperWalk.tileStates;const v=Object.values(s);return JSON.stringify({total:v.length, overshoot:v.filter(t=>t.f>1).length, foldingDown:v.filter(t=>t.target===0).length, maxF:Math.max(...v.map(t=>t.f)), minF:Math.min(...v.map(t=>t.f))})})()`));

// 聊天：打开面板并发送一句话
console.log('聊天:', await ev(`(async()=>{
  __paperWalk.chat.open();
  const f=document.querySelector('#pw-chat .pw-row');
  const i=document.querySelector('#pw-chat .pw-input');
  i.value='今天有点累';
  f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));
  await new Promise(r=>setTimeout(r,1400));
  return JSON.stringify({open:__paperWalk.chat.isOpen, msgs:[...document.querySelectorAll('#pw-chat .pw-msg')].map(e=>e.textContent)});
})()`));

console.log('最终状态:', await ev(`JSON.stringify({pos:__paperWalk.position, tiles:__paperWalk.tiles, stats:__paperWalkStats, tilt:__paperWalk.tilt.enabled})`));
ws.close();
