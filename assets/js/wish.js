/* Shop wish list: tap "I want one" to add a product, leave an email once, later picks are sent by themselves.
   Picks and the email stay on this device (localStorage). Nothing is paid.
   All sending goes through W.send() so the Kit form can be swapped in one place.
   Not on kimoplay.com (or ?preview=1) = preview: nothing leaves the page, the reply is faked (add ?fail=1 to fake an error). */
window.W=(function(){
const KIT={action:'https://app.kit.com/forms/10388574/subscriptions'}; /* Kit form; same email again replaces fields[wishlist] with the new list. No tags. */
const LIVE=/(^|\.)kimoplay\.com$/.test(location.hostname)&&!/[?&]preview=1/.test(location.search); /* anywhere else = preview, nothing is sent */
const LS=(()=>{try{localStorage.setItem('kp.t','1');localStorage.removeItem('kp.t');return localStorage}catch(e){const m={};return{getItem:k=>k in m?m[k]:null,setItem:(k,v)=>m[k]=String(v),removeItem:k=>delete m[k]}}})(),K1='kp.list',K2='kp.email';
const get=()=>{try{return JSON.parse(LS.getItem(K1)||'[]')}catch(e){return[]}};
let list=get(),email=LS.getItem(K2)||'',on=()=>{};
const save=()=>LS.setItem(K1,JSON.stringify(list));
async function send(){ /* the ONLY place that talks to Kit; sends the full current list each time */
 const ids=[...list].sort((a,b)=>a-b);
 if(!LIVE){await new Promise(r=>setTimeout(r,600));if(/[?&]fail=1/.test(location.search))throw new Error('preview error');return{preview:true}}
 const f=new FormData();f.append('email_address',email);f.append('fields[wishlist]',ids.join(','));
 const r=await fetch(KIT.action,{method:'POST',body:f,headers:{Accept:'application/json'}});
 if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json().catch(()=>({}));if(j.status!=='success')throw new Error(j.status||'bad reply');return j}
return{
 KIT,list:()=>list,email:()=>email,has:i=>list.includes(i),onchange:f=>on=f,send,
 toggle(i){list=list.includes(i)?list.filter(x=>x!==i):[...list,i];save();on();return list.includes(i)},
 setEmail(e){email=e;LS.setItem(K2,e);on()},
 forget(){email='';LS.removeItem(K2);on()},
 mask:e=>e.replace(/^(.)[^@]*(@.*)$/,'$1•••$2'),
 preview:()=>!LIVE
}})();
