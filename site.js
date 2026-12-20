/* Website version only: connects Schwa to its own Supabase project.
   Sets window.SCHWA_SB for the Compete screens and gives the game's existing
   save-sync code a small stand-in for the account features it has inside Claude. */
(function(){
 if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
 const C=window.SCHWA_CFG||{};if(!C.url||!C.key||!window.supabase)return;
 let sb;try{sb=window.supabase.createClient(C.url,C.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(e){return}
 window.SCHWA_SB=sb;document.documentElement.classList.add('gating');
 const sess=sb.auth.getSession().then(r=>(r&&r.data&&r.data.session)||null).catch(()=>null);
 window.claude={use:async name=>{const s=await sess;if(!s)return null;const uid=s.user.id;
  if(name==='user')return{id:async()=>uid,me:async()=>({name:s.user.email||''})};
  if(name==='db')return{doc:p=>{const m=/\/(save|backup)$/.exec(p);const key=m?m[1]:'save';return{
   get:async()=>{const {data,error}=await sb.from('saves').select('data').eq('user_id',uid).eq('key',key).maybeSingle();if(error)throw error;return{exists:!!data,data:()=>data?data.data:null}},
   set:async o=>{const {error}=await sb.from('saves').upsert({user_id:uid,key,data:o,updated_at:new Date().toISOString()},{onConflict:'user_id,key'});if(error)throw error}}}};
  return null}};
})();
