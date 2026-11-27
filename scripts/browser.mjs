import fs from 'node:fs';
import path from 'node:path';
export async function openPage(port=9233) {
  const response=await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'});
  if(!response.ok)throw new Error(`Browser connection ${response.status}`);
  const target=await response.json();
  const socket=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});});
  let id=0;const pending=new Map(),errors=[];
  socket.addEventListener('message',event=>{const data=JSON.parse(event.data);if(data.id&&pending.has(data.id)){const task=pending.get(data.id);pending.delete(data.id);clearTimeout(task.timer);data.error?task.reject(new Error(JSON.stringify(data.error))):task.resolve(data.result);}if(data.method==='Runtime.exceptionThrown')errors.push(data.params.exceptionDetails.text+': '+(data.params.exceptionDetails.exception?.description??''));});
  const send=(method,params={})=>new Promise((resolve,reject)=>{const requestId=++id,timer=setTimeout(()=>{pending.delete(requestId);reject(new Error(`Timed out: ${method}`));},35000);pending.set(requestId,{resolve,reject,timer});socket.send(JSON.stringify({id:requestId,method,params}));});
  await send('Page.enable');await send('Runtime.enable');
  const evaluate=async(expression)=>{const result=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw new Error(result.exceptionDetails.exception?.description??'Browser evaluation failed');return result.result.value;};
  const viewport=async(width,height=1080,mobile=false)=>send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
  const navigate=async(url)=>{const result=await send('Page.navigate',{url});if(result.errorText)throw new Error(result.errorText);for(let i=0;i<50;i++){await new Promise(resolve=>setTimeout(resolve,300));try{if(await evaluate('document.readyState === "complete"'))break;}catch{}}await evaluate('document.fonts.ready.then(()=>true)');await new Promise(resolve=>setTimeout(resolve,900));};
  const screenshot=async(file,full=false)=>{let options={format:'png',captureBeyondViewport:full};if(full){const {cssContentSize}=await send('Page.getLayoutMetrics');options.clip={x:0,y:0,width:cssContentSize.width,height:cssContentSize.height,scale:1};}const result=await send('Page.captureScreenshot',options);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,Buffer.from(result.data,'base64'));};
  return {send,evaluate,viewport,navigate,screenshot,errors,close:async()=>{await send('Page.close').catch(()=>{});socket.close();}};
}
