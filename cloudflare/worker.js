const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#090d18"><meta name="description" content="Christy AI 1 — an independent AI research preview from Christy AI Research.">
<title>Christy AI 1 | Independent AI Research</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23b45cff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2338dfff%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2216%22%20fill%3D%22%23090d18%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223%22%20fill%3D%22%2315152e%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%222%22%2F%3E%3Cellipse%20cx%3D%2232%22%20cy%3D%2232%22%20rx%3D%2229%22%20ry%3D%2212%22%20transform%3D%22rotate(-35%2032%2032)%22%20fill%3D%22none%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M43%2022a15%2015%200%201%200%200%2020%22%20fill%3D%22none%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22m48%2010%202%205%205%202-5%202-2%205-2-5-5-2%205-2z%22%20fill%3D%22%23c9a3ff%22%2F%3E%3C%2Fsvg%3E">
<style>
:root{color-scheme:dark;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#090d18;color:#edf2ff}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 55% -20%,#24345d 0,transparent 48%),#090d18}.shell{min-height:100vh;display:grid;grid-template-columns:250px 1fr}.side{border-right:1px solid #ffffff12;padding:24px 18px;display:flex;flex-direction:column;background:#080d19a8}.brand{display:flex;align-items:center;gap:12px;color:#fff;text-decoration:none;font-size:16px;font-weight:750}.mark{height:38px;width:38px;border-radius:13px;background:linear-gradient(135deg,#8b7cff,#35c8dc);display:grid;place-items:center;color:#07101e;font-size:22px;font-weight:900}.brand small{display:block;color:#8290ad;font-size:9px;letter-spacing:2px;margin-top:3px}.new{margin-top:32px;padding:12px 14px;border:1px solid #ffffff20;border-radius:12px;background:#ffffff09;color:#e8edff;text-align:left;font-weight:650;cursor:pointer}.sidefoot{margin-top:auto;color:#8491ab;font-size:12px}.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e4ad57;margin-right:8px}.main{display:flex;flex-direction:column;min-width:0;min-height:100vh}.top{height:72px;border-bottom:1px solid #ffffff12;display:flex;align-items:center;justify-content:space-between;padding:0 32px}.model{display:flex;align-items:center;gap:12px}.orb{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#8a7aff24;color:#b6aaff;font-size:20px}.model small{display:block;color:#8290ad;font-size:11px;margin-top:3px}.pill{font-size:11px;color:#e9bd75;border:1px solid #8c673b66;padding:6px 10px;border-radius:20px}.content{width:min(820px,calc(100% - 40px));margin:0 auto;flex:1;display:flex;flex-direction:column;justify-content:center;padding:38px 0 22px}.welcome{text-align:center;margin:auto 0}.symbol{width:58px;height:58px;border-radius:20px;background:linear-gradient(135deg,#8b7cff33,#35c8dc22);border:1px solid #a99cff35;color:#b9b0ff;font-size:30px;display:grid;place-items:center;margin:0 auto 25px}.eyebrow{color:#a69aff;font-size:10px;letter-spacing:3px;font-weight:800}.welcome h1{font-size:clamp(34px,6vw,54px);line-height:1.08;letter-spacing:-2px;margin:18px 0}.welcome h1 span{color:#a89cff}.copy{color:#9ba8c3;line-height:1.7}.prompts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:38px}.prompt{background:#111a2b;border:1px solid #ffffff14;color:#dce4fa;border-radius:14px;padding:16px;text-align:left;min-height:90px;cursor:pointer;transition:.2s}.prompt:hover{border-color:#9a8aff88;transform:translateY(-2px)}.messages{display:flex;flex-direction:column;gap:22px;padding:20px 0}.message{display:flex;gap:13px;align-items:flex-start}.avatar{width:32px;height:32px;border-radius:11px;background:#8d7cff26;color:#c1b9ff;display:grid;place-items:center;flex:none}.user .avatar{background:#35c8dc20;color:#7ce1ec}.author{font-size:12px;font-weight:750;margin:2px 0 7px}.bubble{color:#dce4f7;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere}.composer-wrap{padding:12px 0 20px}.composer{background:#111a2b;border:1px solid #ffffff22;border-radius:18px;padding:12px;box-shadow:0 16px 60px #0005}.composer textarea{width:100%;resize:vertical;min-height:54px;max-height:180px;background:transparent;border:0;outline:0;color:#fff;font:inherit;padding:7px}.composer textarea::placeholder{color:#7e8ba8}.foot{display:flex;justify-content:space-between;align-items:center;color:#7f8ca7;font-size:11px}.send{border:0;border-radius:11px;width:38px;height:38px;background:linear-gradient(135deg,#9b8cff,#51ccdb);color:#07101c;font-size:23px;font-weight:800;cursor:pointer}.send:disabled{opacity:.4;cursor:not-allowed}.note{text-align:center;color:#75819b;font-size:10px;margin:10px 0 0}.notice{padding:11px 13px;border:1px solid #8d6b3e66;background:#8d6b3e18;color:#e7c58d;border-radius:12px;font-size:12px;line-height:1.5;margin-bottom:12px}.hidden{display:none}@media(max-width:700px){.shell{grid-template-columns:1fr}.side{display:none}.top{padding:0 18px;height:62px}.content{width:calc(100% - 28px);padding-top:26px}.prompts{grid-template-columns:1fr;gap:8px;margin-top:24px}.prompt{min-height:0;padding:13px}.welcome h1{font-size:39px}.composer-wrap{padding-bottom:12px}}
.top-controls{display:flex;align-items:center;gap:10px}.account-button,.voice-button,.speak-button{border:1px solid #ffffff25;background:#ffffff0b;color:#e6edff;border-radius:11px;padding:9px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}.account-button:hover,.voice-button:hover,.speak-button:hover{border-color:#9c8cff}.voice-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.voice-status{font-size:10px;color:#8896b3}.voice-select{max-width:116px;background:#111a2b;color:#dce4f7;border:1px solid #ffffff25;border-radius:9px;padding:8px 7px;font-size:11px}.voice-button:disabled{opacity:.45;cursor:not-allowed}.speak-button{margin-top:10px;padding:6px 9px;font-size:11px}.auth-overlay{position:fixed;inset:0;z-index:20;background:#050914cc;display:grid;place-items:center;padding:18px;backdrop-filter:blur(12px)}.auth-card{width:min(420px,100%);background:#111a2b;border:1px solid #ffffff24;border-radius:20px;padding:25px;box-shadow:0 24px 90px #0009;position:relative}.auth-card h2{font-size:27px;margin:5px 0 18px}.auth-card label{display:block;color:#a9b6d0;font-size:12px;margin:12px 0}.auth-card input{display:block;width:100%;margin-top:7px;background:#091120;border:1px solid #ffffff20;border-radius:10px;padding:12px;color:#fff;font:inherit}.auth-submit{width:100%;margin-top:12px;padding:12px;border:0;border-radius:11px;background:linear-gradient(135deg,#9b8cff,#51ccdb);color:#07101c;font-weight:800;cursor:pointer}.auth-close{position:absolute;right:17px;top:13px;border:0;background:transparent;color:#dce4f7;font-size:24px;cursor:pointer}.auth-switch{display:block;margin:14px auto 0;border:0;background:transparent;color:#afa4ff;font:inherit;font-size:12px;cursor:pointer}.auth-note,.auth-error{font-size:11px;line-height:1.5;color:#8491aa}.auth-error{color:#ff9d9d;min-height:16px}.hidden{display:none!important}@media(max-width:700px){.top-controls{gap:6px}.account-button{padding:8px 9px}.voice-row{gap:7px}.voice-status{font-size:9px}}.brand-logo{width:40px;height:40px;flex:none;border-radius:12px}.hero-logo{width:88px;height:88px;margin:0 auto 24px;display:block;filter:drop-shadow(0 0 16px #8c5cff66)}.avatar.assistant{background:#16132c}</style></head>
<body><div class="shell"><aside class="side"><a class="brand" href="/"><img class="brand-logo" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23b45cff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2338dfff%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2216%22%20fill%3D%22%23090d18%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223%22%20fill%3D%22%2315152e%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%222%22%2F%3E%3Cellipse%20cx%3D%2232%22%20cy%3D%2232%22%20rx%3D%2229%22%20ry%3D%2212%22%20transform%3D%22rotate(-35%2032%2032)%22%20fill%3D%22none%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M43%2022a15%2015%200%201%200%200%2020%22%20fill%3D%22none%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22m48%2010%202%205%205%202-5%202-2%205-2-5-5-2%205-2z%22%20fill%3D%22%23c9a3ff%22%2F%3E%3C%2Fsvg%3E" alt="Christy AI logo"><span>Christy AI<small>RESEARCH</small></span></a><button class="new" id="newChat">＋ &nbsp; New chat</button><div class="sidefoot"><p><span class="dot"></span><span id="sideStatus">Checking AI service…</span></p><p>Christy AI 1 · Preview</p></div></aside><main class="main"><header class="top"><div class="model"><img class="brand-logo" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23b45cff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2338dfff%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2216%22%20fill%3D%22%23090d18%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223%22%20fill%3D%22%2315152e%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%222%22%2F%3E%3Cellipse%20cx%3D%2232%22%20cy%3D%2232%22%20rx%3D%2229%22%20ry%3D%2212%22%20transform%3D%22rotate(-35%2032%2032)%22%20fill%3D%22none%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M43%2022a15%2015%200%201%200%200%2020%22%20fill%3D%22none%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22m48%2010%202%205%205%202-5%202-2%205-2-5-5-2%205-2z%22%20fill%3D%22%23c9a3ff%22%2F%3E%3C%2Fsvg%3E" alt=""><div><strong>Christy AI 1</strong><small>Independent research preview</small></div></div><div class="top-controls"><button class="account-button" id="accountButton" type="button">Sign in</button><span class="pill" id="status">Checking service…</span></div></header><section class="content"><div class="notice" id="notice">Research preview: the interface and account features are available. Model replies will be enabled after the independent Nano inference service passes deployment tests.</div><div class="welcome" id="welcome"><img class="hero-logo" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23b45cff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2338dfff%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2216%22%20fill%3D%22%23090d18%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2223%22%20fill%3D%22%2315152e%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%222%22%2F%3E%3Cellipse%20cx%3D%2232%22%20cy%3D%2232%22%20rx%3D%2229%22%20ry%3D%2212%22%20transform%3D%22rotate(-35%2032%2032)%22%20fill%3D%22none%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M43%2022a15%2015%200%201%200%200%2020%22%20fill%3D%22none%22%20stroke%3D%22url(%23g)%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22m48%2010%202%205%205%202-5%202-2%205-2-5-5-2%205-2z%22%20fill%3D%22%23c9a3ff%22%2F%3E%3C%2Fsvg%3E" alt="Christy AI logo"><div class="eyebrow">CHRISTY AI RESEARCH</div><h1>What can I help<br><span>you with today?</span></h1><p class="copy">Explore ideas, learn technical concepts, and experiment with an independent AI research project.</p><div class="prompts"><button class="prompt">Explain a difficult topic in simple words ↗</button><button class="prompt">Help me plan a project from scratch ↗</button><button class="prompt">Write and review some code ↗</button></div></div><div class="messages hidden" id="messages"></div><div class="composer-wrap"><form class="composer" id="form"><textarea id="input" rows="2" maxlength="20000" placeholder="Message Christy AI 1…" aria-label="Message Christy AI 1"></textarea><div class="foot"><div class="voice-row"><button class="voice-button" id="micButton" type="button">🎙 Speak</button><select class="voice-select" id="voiceLanguage" aria-label="Voice language"><option value="en-IN">English</option><option value="ml-IN">Malayalam</option><option value="hi-IN">Hindi</option></select><span class="voice-status" id="voiceStatus">Choose a language and speak</span></div><span>Enter to send · Shift + Enter</span><button class="send" id="send" type="submit" disabled>↑</button></div></form><p class="note">AI can make mistakes. Check important information.</p></div></section></main></div>
<div class="auth-overlay hidden" id="authOverlay" role="dialog" aria-modal="true" aria-labelledby="authTitle"><section class="auth-card"><button class="auth-close" id="authClose" type="button" aria-label="Close">×</button><p class="eyebrow">CHRISTY AI ACCOUNT</p><h2 id="authTitle">Sign in</h2><form id="authForm"><label id="nameField" class="hidden">Display name<input id="authName" type="text" minlength="2" maxlength="40" autocomplete="name"></label><label>Email address<input id="authEmail" type="email" maxlength="254" autocomplete="email" required></label><label>Password<input id="authPassword" type="password" minlength="10" maxlength="128" autocomplete="current-password" required></label><button class="auth-submit" id="authSubmit" type="submit">Sign in</button></form><button class="auth-switch" id="authSwitch" type="button">Create a free account</button><p class="auth-note">Use a unique password. Email verification is not enabled yet.</p><p class="auth-error" id="authError" role="alert"></p></section></div><script>
let history=[];const input=document.getElementById('input'),send=document.getElementById('send'),form=document.getElementById('form'),messages=document.getElementById('messages'),welcome=document.getElementById('welcome'),notice=document.getElementById('notice');
input.addEventListener('input',()=>send.disabled=!input.value.trim());
function addMessage(role,text){welcome.classList.add('hidden');messages.classList.remove('hidden');const row=document.createElement('article');row.className='message '+role;const avatar=document.createElement('div');avatar.className='avatar';avatar.textContent=role==='assistant'?'✦':'Y';const body=document.createElement('div');const author=document.createElement('div');author.className='author';author.textContent=role==='assistant'?'Christy AI 1':'You';const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;body.append(author,bubble);if(role==="assistant"){const speak=document.createElement("button");speak.className="speak-button";speak.type="button";speak.textContent="🔊 Read aloud";speak.addEventListener("click",()=>speakText(text));body.append(speak);}row.append(avatar,body);messages.append(row);row.scrollIntoView({behavior:'smooth',block:'end'});}
async function check(){try{const r=await fetch('/api/health');const d=await r.json();if(d.status==='ok'){document.getElementById('status').textContent=d.chat_backend==='nano_api'?'AI online':'Model offline';document.getElementById('sideStatus').textContent='Accounts online';if(d.chat_backend==='nano_api')notice.classList.add('hidden');else{notice.textContent='Website, accounts and voice are online. The Christy AI model server still needs deployment.';notice.classList.remove('hidden');}}}catch{document.getElementById('status').textContent='Service offline';document.getElementById('sideStatus').textContent='AI service offline';}}
form.addEventListener('submit',async e=>{e.preventDefault();const text=input.value.trim();if(!text)return;history.push({role:'user',content:text});addMessage('user',text);input.value='';send.disabled=true;send.textContent='…';try{const r=await fetch('/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:history,use_web_search:false})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.detail||'AI request failed ('+r.status+')');if(typeof d.reply!=='string'||!d.reply.trim())throw new Error('The AI service returned an empty reply.');history.push({role:'assistant',content:d.reply});addMessage('assistant',d.reply);notice.classList.add('hidden');}catch(err){notice.textContent='AI service error: '+(err.message||'Please try again.');notice.classList.remove('hidden');}finally{send.textContent='↑';send.disabled=!input.value.trim();input.focus();}});
document.querySelectorAll('.prompt').forEach(b=>b.addEventListener('click',()=>{input.value=b.textContent.replace(' ↗','');send.disabled=false;input.focus();}));
document.getElementById('newChat').addEventListener('click',()=>{history=[];messages.replaceChildren();messages.classList.add('hidden');welcome.classList.remove('hidden');notice.classList.remove('hidden');input.value='';send.disabled=true;});
let authMode='login';let currentUser=null;let recognition=null;let voiceLanguage='en-IN';
const authOverlay=document.getElementById('authOverlay'),authForm=document.getElementById('authForm'),authName=document.getElementById('authName'),authEmail=document.getElementById('authEmail'),authPassword=document.getElementById('authPassword'),authError=document.getElementById('authError'),accountButton=document.getElementById('accountButton'),micButton=document.getElementById('micButton'),voiceStatus=document.getElementById('voiceStatus'),voiceLanguageSelect=document.getElementById('voiceLanguage');
function showAuth(mode){authMode=mode;authError.textContent='';document.getElementById('authTitle').textContent=mode==='register'?'Create your account':'Sign in';document.getElementById('authSubmit').textContent=mode==='register'?'Create account':'Sign in';document.getElementById('nameField').classList.toggle('hidden',mode!=='register');authName.required=mode==='register';authPassword.autocomplete=mode==='register'?'new-password':'current-password';document.getElementById('authSwitch').textContent=mode==='register'?'Already have an account? Sign in':'Create a free account';authOverlay.classList.remove('hidden');authEmail.focus();}
function closeAuth(){authOverlay.classList.add('hidden');authError.textContent='';}
function updateAccount(){accountButton.textContent=currentUser?'Sign out':'Sign in';accountButton.title=currentUser?'Signed in as '+currentUser.display_name+' — click to sign out':'Sign in or create a free account';document.getElementById('sideStatus').textContent=currentUser?'Signed in as '+currentUser.display_name:'AI service status';}
async function refreshAccount(){try{const response=await fetch('/api/auth/me',{credentials:'same-origin'});const data=await response.json();currentUser=data.user||null;}catch{currentUser=null;}updateAccount();}
async function sendAuth(path,payload){const response=await fetch(path,{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.detail||'Account request failed.');return data;}
authForm.addEventListener('submit',async event=>{event.preventDefault();authError.textContent='';const button=document.getElementById('authSubmit');button.disabled=true;button.textContent='Please wait…';try{const payload={email:authEmail.value,password:authPassword.value};if(authMode==='register')payload.display_name=authName.value;const data=await sendAuth('/api/auth/'+authMode,payload);currentUser=data.user;updateAccount();authForm.reset();closeAuth();}catch(error){authError.textContent=error.message||'Please try again.';}finally{button.disabled=false;button.textContent=authMode==='register'?'Create account':'Sign in';}});
document.getElementById('authSwitch').addEventListener('click',()=>showAuth(authMode==='login'?'register':'login'));document.getElementById('authClose').addEventListener('click',closeAuth);authOverlay.addEventListener('click',event=>{if(event.target===authOverlay)closeAuth();});accountButton.addEventListener('click',async()=>{if(!currentUser){showAuth('login');return;}try{await sendAuth('/api/auth/logout',{});currentUser=null;updateAccount();}catch{authError.textContent='Could not sign out. Please try again.';}});
function speakText(text){
 const synth=window.speechSynthesis;
 if(!synth||typeof SpeechSynthesisUtterance==='undefined'){
  voiceStatus.textContent='Read aloud is not available in this browser. Try Chrome or enable text-to-speech in device settings.';
  return;
 }
 const value=String(text||'').trim();
 if(!value){voiceStatus.textContent='There is no reply to read aloud yet.';return;}
 if(synth.speaking||synth.pending){
  synth.cancel();
  voiceStatus.textContent='Stopped reading.';
  return;
 }
 const utterance=new SpeechSynthesisUtterance(value);
 utterance.lang=voiceLanguage||'en-IN';
 utterance.rate=0.95;
 utterance.onstart=()=>{voiceStatus.textContent='Reading reply aloud…';};
 utterance.onend=()=>{voiceStatus.textContent='Read aloud finished.';};
 utterance.onerror=event=>{
  if(event.error==='canceled'||event.error==='interrupted'){
   voiceStatus.textContent='Speech stopped.';
  }else{
   voiceStatus.textContent='Read aloud failed: '+(event.error||'speech engine error');
  }
 };
 const voices=synth.getVoices?synth.getVoices():[];
 const lang=utterance.lang.toLowerCase();
 const preferred=voices.find(v=>String(v.lang||'').toLowerCase()===lang)||voices.find(v=>String(v.lang||'').toLowerCase().startsWith(lang.split('-')[0]));
 if(preferred)utterance.voice=preferred;
 // Do not call cancel() immediately before speak(): on mobile browsers that can
 // interrupt the new utterance even when there was nothing queued to cancel.
 synth.speak(utterance);
 if(synth.paused)synth.resume();
}
function initVoice(){const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!window.isSecureContext){micButton.disabled=true;voiceStatus.textContent='Microphone input needs a secure HTTPS connection.';return;}if(!Speech){micButton.disabled=true;voiceStatus.textContent='Voice typing is unavailable in this browser. Open this site in Chrome to use the microphone.';}else{recognition=new Speech();recognition.lang=voiceLanguage;recognition.continuous=false;recognition.interimResults=true;let listening=false;recognition.onstart=()=>{listening=true;micButton.textContent='■ Stop';voiceStatus.textContent='Listening… speak now.';};recognition.onresult=event=>{let transcript='';for(let i=event.resultIndex;i<event.results.length;i++){if(event.results[i].isFinal)transcript+=event.results[i][0].transcript;}if(transcript.trim()){input.value=(input.value?input.value+' ':'')+transcript.trim();input.dispatchEvent(new Event('input',{bubbles:true}));voiceStatus.textContent='Voice text added. Press send when ready.';}};recognition.onerror=event=>{const messages={'not-allowed':'Microphone permission is blocked. Allow microphone access for this site in browser settings.','service-not-allowed':'The browser speech service is unavailable for this site.','audio-capture':'No microphone was detected. Check your device microphone.','no-speech':'No speech was detected. Tap Speak and try again.','network':'The browser speech service could not connect. Check your internet connection and retry.','aborted':'Voice typing was stopped.'};voiceStatus.textContent=messages[event.error]||('Voice input failed: '+event.error);};recognition.onend=()=>{listening=false;micButton.textContent='🎙 Speak';if(voiceStatus.textContent==='Listening… speak now.')voiceStatus.textContent='Ready. Tap Speak to try again.';};voiceLanguageSelect.addEventListener('change',()=>{voiceLanguage=voiceLanguageSelect.value;if(recognition){try{recognition.lang=voiceLanguage;}catch{}}voiceStatus.textContent='Voice language: '+voiceLanguageSelect.options[voiceLanguageSelect.selectedIndex].text;});micButton.addEventListener('click',async()=>{if(listening){recognition.stop();return;}micButton.disabled=true;voiceStatus.textContent='Checking microphone permission…';try{if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){const stream=await navigator.mediaDevices.getUserMedia({audio:true});stream.getTracks().forEach(track=>track.stop());}recognition.lang=voiceLanguage;recognition.start();}catch(error){const name=error&&error.name||'';voiceStatus.textContent=name==='NotAllowedError'||name==='PermissionDeniedError'?'Microphone permission is blocked. Allow it in browser site settings, then retry.':name==='NotFoundError'?'No microphone was found on this device.':'Could not start the microphone: '+(error&&error.message||'please retry');}finally{micButton.disabled=false;}});}}
async function initAuth(){await refreshAccount();}
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeAuth();});
check();initAuth();initVoice();
</script></body></html>`;

const PBKDF2_ITERATIONS = 100000;
const SESSION_SECONDS = 30 * 24 * 60 * 60;
const encoder = new TextEncoder();
function hex(bytes) { return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join(''); }
function unhex(value) { return new Uint8Array((value.match(/.{2}/g) || []).map(x => parseInt(x, 16))); }
async function sha256(value) { const digest = await crypto.subtle.digest('SHA-256', typeof value === 'string' ? encoder.encode(value) : value); return hex(new Uint8Array(digest)); }
async function passwordDigest(password, saltHex) { const material = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']); const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unhex(saltHex), iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' }, material, 256); return hex(new Uint8Array(bits)); }
function safeEqual(a, b) { if (a.length !== b.length) return false; let diff = 0; for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i); return diff === 0; }
function cookieValue(request, name) { const raw = request.headers.get('Cookie') || ''; for (const part of raw.split(';')) { const item = part.trim(); const at = item.indexOf('='); if (at > 0 && item.slice(0, at) === name) return item.slice(at + 1); } return ''; }
function sessionCookie(token, maxAge) { return '__Host-christy_session=' + token + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + maxAge; }
async function createSession(env, userId) { const token = hex(crypto.getRandomValues(new Uint8Array(32))); const tokenHash = await sha256(token); const now = Math.floor(Date.now() / 1000); await env.DB.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)').bind(tokenHash, userId, now + SESSION_SECONDS, new Date().toISOString()).run(); return sessionCookie(token, SESSION_SECONDS); }
async function getSessionUser(request, env) { const token = cookieValue(request, '__Host-christy_session'); if (!token || !env.DB) return null; const tokenHash = await sha256(token); const now = Math.floor(Date.now() / 1000); const row = await env.DB.prepare('SELECT u.id, u.display_name, u.email FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ? LIMIT 1').bind(tokenHash, now).first(); return row || null; }
async function authRateLimited(request, env) { const ip = request.headers.get('CF-Connecting-IP') || 'unknown'; const ipHash = await sha256(ip); const now = Math.floor(Date.now() / 1000); await env.DB.prepare('DELETE FROM auth_attempts WHERE created_at < ?').bind(now - 3600).run(); const row = await env.DB.prepare('SELECT COUNT(*) AS total FROM auth_attempts WHERE ip_hash = ? AND created_at > ?').bind(ipHash, now - 900).first(); if ((row?.total || 0) >= 20) return true; await env.DB.prepare('INSERT INTO auth_attempts (ip_hash, created_at) VALUES (?, ?)').bind(ipHash, now).run(); return false; }
function publicUser(row) { return row ? { id: row.id, display_name: row.display_name, email: row.email } : null; }

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" };
    const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), { status, headers: { ...headers, ...extra } });

    if (url.pathname.startsWith("/api/auth/")) {
      if (!env.DB) return json({ detail: "Account storage is not configured." }, 503);
      const origin = request.headers.get("Origin");
      if (origin && new URL(origin).origin !== url.origin) return json({ detail: "Cross-origin account requests are not allowed." }, 403);
      if (url.pathname === "/api/auth/me" && request.method === "GET") {
        try { const user = await getSessionUser(request, env); return json({ user: publicUser(user) }); }
        catch { return json({ detail: "Could not read the account session." }, 503); }
      }
      if (url.pathname === "/api/auth/logout" && request.method === "POST") {
        try { const token = cookieValue(request, "__Host-christy_session"); if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run(); return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) }); }
        catch { return json({ detail: "Could not sign out. Please try again." }, 503); }
      }
      if ((url.pathname === "/api/auth/register" || url.pathname === "/api/auth/login") && request.method === "POST") {
        try {
          if (await authRateLimited(request, env)) return json({ detail: "Too many account attempts. Please try again in 15 minutes." }, 429);
          const body = await request.json();
          const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
          const password = typeof body.password === "string" ? body.password : "";
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return json({ detail: "Enter a valid email address." }, 400);
          if (password.length < 10 || password.length > 128) return json({ detail: "Password must be 10 to 128 characters." }, 400);
          let user;
          if (url.pathname === "/api/auth/register") {
            const name = typeof body.display_name === "string" ? body.display_name.trim() : "";
            if (name.length < 2 || name.length > 40) return json({ detail: "Name must be 2 to 40 characters." }, 400);
            const id = crypto.randomUUID(); const salt = hex(crypto.getRandomValues(new Uint8Array(16))); const passwordHash = await passwordDigest(password, salt);
            try { await env.DB.prepare("INSERT INTO users (id, display_name, email, password_salt, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(id, name, email, salt, passwordHash, new Date().toISOString()).run(); }
            catch { return json({ detail: "An account with this email may already exist." }, 409); }
            user = { id: id, display_name: name, email: email };
          } else {
            const row = await env.DB.prepare("SELECT id, display_name, email, password_salt, password_hash FROM users WHERE email = ? LIMIT 1").bind(email).first();
            if (!row) return json({ detail: "Email or password is incorrect." }, 401);
            const candidate = await passwordDigest(password, row.password_salt);
            if (!safeEqual(candidate, row.password_hash)) return json({ detail: "Email or password is incorrect." }, 401);
            user = publicUser(row);
          }
          const cookie = await createSession(env, user.id);
          return json({ user: user }, 200, { "set-cookie": cookie });
        } catch { return json({ detail: "Account request failed. Please try again." }, 503); }
      }
      return json({ detail: "Account route not found." }, 404);
    }
    if (url.pathname === "/api/health" && (request.method === "GET" || request.method === "HEAD")) {
      let chatBackend = "not_connected";
      if (env.AI_BACKEND_URL) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 3500);
        try {
          const healthUrl = new URL("/api/health", env.AI_BACKEND_URL);
          const upstream = await fetch(healthUrl.toString(), { headers: { "accept": "application/json" }, signal: controller.signal });
          const backend = await upstream.json().catch(() => ({}));
          chatBackend = upstream.ok && backend.provider === "nano" && backend.provider_configured === true ? "nano_api" : "unavailable";
        } catch { chatBackend = "unavailable"; }
        finally { clearTimeout(timeout); }
      }
      return json({ status: "ok", website: "online", assistant: "Christy AI 1", chat_backend: chatBackend, provider: "Christy AI Research", model: "Christy AI 1 Nano", accounts: Boolean(env.DB), voice: "browser_native" });
    }

    if (url.pathname === "/api/chat" && request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const body = await request.json();
        if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 40) {
          return json({ detail: "Send between 1 and 40 chat messages." }, 400);
        }
        const messages = [];
        for (const item of body.messages) {
          if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string" || !item.content.trim() || item.content.length > 20000) {
            return json({ detail: "Each message must have a valid role and non-empty text under 20,000 characters." }, 400);
          }
          messages.push({ role: item.role, content: item.content });
        }
        if (messages[messages.length - 1].role !== "user") {
          return json({ detail: "The last message must be from the user." }, 400);
        }
        const prompt = [
          { role: "system", content: "You are Christy AI 1, an AI assistant from Christy AI Research. Be helpful, accurate, clear, and friendly. If uncertain, say so. Do not claim to have performed actions you did not perform. Follow safety rules and do not provide instructions that facilitate harm." },
          ...messages.slice(-30)
        ];
        if (!env.AI_BACKEND_URL) return json({ detail: "Christy AI model inference is not deployed yet. The site will not send your prompt to another AI provider." }, 503);
        const target = new URL("/api/chat", env.AI_BACKEND_URL);
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 90000);
        let upstream;
        try {
          upstream = await fetch(target.toString(), {
            method: "POST",
            headers: { "content-type": "application/json", "accept": "application/json" },
            body: JSON.stringify({ messages: messages, use_web_search: false }),
            signal: controller.signal
          });
        } finally {
          clearTimeout(timeout);
        }
        const payload = await upstream.json().catch(() => null);
        if (!payload || typeof payload !== "object") {
          return json({ detail: "The Christy AI backend returned an invalid response. Please try again." }, 502);
        }
        if (upstream.ok && (typeof payload.reply !== "string" || !payload.reply.trim())) {
          return json({ detail: "The Christy AI backend returned an empty reply." }, 502);
        }
        return json(payload, upstream.status);
      } catch (error) {
        return json({ detail: "The AI service could not complete this request. Please try again shortly." }, 502);
      }
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405 });
    }
    return new Response(request.method === "HEAD" ? null : page, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin"
      }
    });
  }
};