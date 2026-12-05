import {tutor} from '../engine.mjs';
import {validate,input} from '../lib/http.mjs';
export default async function handler(req,res){
 if(!validate(req,res))return;
 try{res.status(200).json(await tutor(input(req)));}catch(e){res.status(503).json({error:e.message||'AI unavailable. Retry.'});}
}
