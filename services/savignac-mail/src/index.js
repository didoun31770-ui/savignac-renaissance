import { connect } from "cloudflare:sockets";
const ADDRESS="contact@chateaudesavignacmona.fr";
const origins=new Set(["https://chateaudesavignacmona.fr","https://www.chateaudesavignacmona.fr"]);
const enc=new TextEncoder();
const b64=s=>btoa(Array.from(enc.encode(s),b=>String.fromCharCode(b)).join(""));
async function smtp(env,email,body){
 const socket=connect({hostname:"ssl0.ovh.net",port:465},{secureTransport:"on",allowHalfOpen:false});
 const reader=socket.readable.getReader(),writer=socket.writable.getWriter();
 let buffer="";const decoder=new TextDecoder();
 async function response(expected){for(;;){let i=buffer.indexOf("\r\n");if(i<0){const r=await reader.read();if(r.done)throw Error("SMTP closed");buffer+=decoder.decode(r.value,{stream:true});continue}const line=buffer.slice(0,i);buffer=buffer.slice(i+2);if(!/^\d{3}[ -]/.test(line))throw Error("SMTP protocol");if(line[3]==="-")continue;if(!expected.includes(Number(line.slice(0,3))))throw Error("SMTP rejected "+line.slice(0,3));return}}
 async function cmd(s,c){await writer.write(enc.encode(s+"\r\n"));await response(c)}
 const timer=setTimeout(()=>{socket.close().catch(()=>{})},20000);
 try{await response([220]);await cmd("EHLO chateaudesavignacmona.fr",[250]);await cmd("AUTH LOGIN",[334]);await cmd(b64(ADDRESS),[334]);await cmd(b64(env.SMTP_PASSWORD),[235]);await cmd("MAIL FROM:<"+ADDRESS+">",[250]);await cmd("RCPT TO:<"+ADDRESS+">",[250,251]);await cmd("DATA",[354]);const message=["From: "+ADDRESS,"To: "+ADDRESS,"Reply-To: "+email,"Subject: Demande de sejour au chateau","Date: "+new Date().toUTCString(),"Message-ID: <"+crypto.randomUUID()+"@chateaudesavignacmona.fr>","MIME-Version: 1.0","Content-Type: text/plain; charset=UTF-8","Content-Transfer-Encoding: base64","",b64(body).match(/.{1,76}/g).join("\r\n"),"."].join("\r\n");await cmd(message,[250]);return true}finally{clearTimeout(timer);reader.releaseLock();writer.releaseLock();await socket.close().catch(()=>{})}
}
export default {async fetch(req,env){
 const origin=req.headers.get("Origin");const headers={"Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin"};if(origins.has(origin)){headers["Access-Control-Allow-Origin"]=origin;headers["Access-Control-Allow-Methods"]="POST, OPTIONS";headers["Access-Control-Allow-Headers"]="Content-Type"}
 const reply=(status,data)=>new Response(JSON.stringify(data),{status,headers});
 if(new URL(req.url).pathname!=="/send")return reply(404,{ok:false});
 if(!origins.has(origin))return reply(403,{ok:false});
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return reply(405,{ok:false});
 if(!env.SMTP_PASSWORD||!env.TURNSTILE_SECRET||!env.MAIL_LIMIT)return reply(503,{ok:false});
 const ip=req.headers.get("CF-Connecting-IP")||"unknown";if(!(await env.MAIL_LIMIT.limit({key:ip})).success)return reply(429,{ok:false});
 try{const raw=await req.text();if(raw.length>20000)return reply(413,{ok:false});const {email,body,token}=JSON.parse(raw);
 if(typeof email!=="string"||email.length>254||!/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)||typeof body!=="string"||!body.trim()||body.length>12000||typeof token!=="string"||token.length>2048)return reply(400,{ok:false});
 const verification=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:token,remoteip:ip})});const result=await verification.json();if(!result.success||!["chateaudesavignacmona.fr","www.chateaudesavignacmona.fr"].includes(result.hostname))return reply(403,{ok:false});
 await smtp(env,email,body);return reply(200,{ok:true,status:"smtp_accepted"});
 }catch{return reply(502,{ok:false,status:"not_confirmed"})}
}};
