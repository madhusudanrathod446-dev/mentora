import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {tutor,generate} from './engine.mjs';
const files={'/':['index.html','text/html'],'/index.html':['index.html','text/html'],'/style.css':['style.css','text/css'],'/script.js':['script.js','text/javascript']};
const json=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
const server=http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname;
 res.setHeader('X-Content-Type-Options','nosniff');
 if(path.startsWith('/api/')){
  if(req.method!=='POST')return json(res,405,{error:'POST required.'});
  // Local server only. Reject browser cross-origin requests.
  if(req.headers.origin&&req.headers.origin!==`http://${req.headers.host}`)return json(res,403,{error:'Cross-origin request blocked.'});
  if(!['/api/tutor','/api/check'].includes(path))return json(res,404,{error:'Not found.'});
  if(!String(req.headers['content-type']).startsWith('application/json'))return json(res,415,{error:'JSON required.'});
  try{let body='';for await(const c of req){body+=c;if(Buffer.byteLength(body)>100000)return json(res,413,{error:'Input too large.'});}
   const input=JSON.parse(body||'{}');const out=path==='/api/check'?await generate('Connection test. Return action answer, text Ready, empty reason and next.',['answer']):await tutor(input);return json(res,200,out);
  }catch(e){return json(res,503,{error:e instanceof SyntaxError?'Invalid JSON request.':e.message||'Request failed.'});}
 }
 if(!files[path]||req.method!=='GET'){res.writeHead(404);return res.end('Not found');}
 try{const [name,mime]=files[path];res.writeHead(200,{'Content-Type':mime+'; charset=utf-8'});res.end(await readFile(new URL(name,import.meta.url)));}catch{res.end('File unavailable.');}
});
server.listen(Number(process.env.PORT||3000),'127.0.0.1',()=>console.log('Mentora: http://127.0.0.1:'+ (process.env.PORT||3000)));
