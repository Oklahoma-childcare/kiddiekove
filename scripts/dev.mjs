import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const port=Number(process.env.PORT||5173);
const root=resolve('dist');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  const requested=decodeURIComponent(url.pathname);
  let file=resolve(root,'.'+requested);
  if(!(file===root||file.startsWith(root+sep))){res.writeHead(403);res.end('Forbidden');return;}
  let s=await stat(file).catch(()=>null);
  if(s?.isDirectory())file=resolve(file,'index.html');
  else if(!s && !extname(file))file=resolve(file,'index.html');
  const b=await readFile(file);
  res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(b);
 }catch(e){res.writeHead(404,{'Content-Type':'text/plain'});res.end('Not found');}
}).listen(port,()=>console.log('Kiddie Kove local website: http://localhost:'+port));
