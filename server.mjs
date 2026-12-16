import http from 'node:http';
import {readFile} from 'node:fs/promises';
import worker from './worker.mjs';
const html=await readFile(new URL('./index.html',import.meta.url));
http.createServer(async(req,res)=>{try{let url=new URL(req.url,'http://127.0.0.1:8787');if(url.pathname==='/api/market'){let r=await worker.fetch(new Request(url,{method:req.method,headers:req.headers}),process.env);res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));}else if(url.pathname==='/'||url.pathname==='/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);}else{res.writeHead(404);res.end();}}catch(e){res.writeHead(500);res.end(String(e.message));}}).listen(8787,'127.0.0.1',()=>console.log('Open http://127.0.0.1:8787'));
