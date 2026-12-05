export function validate(req,res) {
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='POST'){res.status(405).json({error:'POST required'});return false;}
 const origin=req.headers.origin;
 if(origin){try{if(new URL(origin).host!==req.headers.host){res.status(403).json({error:'Cross-origin request blocked'});return false;}}catch{res.status(403).json({error:'Invalid origin'});return false;}}
 if(!String(req.headers['content-type']||'').startsWith('application/json')){res.status(415).json({error:'JSON required'});return false;}
 return true;
}
export function input(req){const d=typeof req.body==='string'?JSON.parse(req.body):req.body;if(!d||typeof d!=='object'||Array.isArray(d)||Buffer.byteLength(JSON.stringify(d))>100000)throw Error('Invalid or oversized request.');return d;}
