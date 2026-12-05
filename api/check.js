import {generate} from '../engine.mjs';
import {validate,input} from '../lib/http.mjs';
export default async function handler(req,res){
 if(!validate(req,res))return;
 try{input(req);res.status(200).json(await generate('Connection test. Return action answer, text Ready, empty reason and next.',['answer']));}catch(e){res.status(503).json({error:e.message||'AI unavailable. Retry.'});}
}
