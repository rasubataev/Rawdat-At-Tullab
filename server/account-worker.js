const ORIGINS=new Set(['https://rawdat.ru','https://www.rawdat.ru','https://rasubataev.github.io']);
const enc=new TextEncoder(), DAY=86400000, DEVICE_TTL=365*DAY;
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
const random=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const unhex=s=>Uint8Array.from(s.match(/../g)||[],v=>parseInt(v,16));
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const validHex=(s,n)=>typeof s==='string'&&s.length===n&&/^[a-f0-9]+$/.test(s);
const eq=(a,b)=>{if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;};
function json(req,data,status=200){const origin=req.headers.get('Origin');return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store','Vary':'Origin','Access-Control-Allow-Origin':ORIGINS.has(origin)?origin:'null','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST, OPTIONS','X-Content-Type-Options':'nosniff'}})}
function fail(req,status,message){return json(req,{error:message},status);}
async function read(req,max){const rd=req.body?.getReader();if(!rd)throw Error('body');let n=0,all=[];try{for(;;){const {done,value}=await rd.read();if(done)break;n+=value.length;if(n>max){await rd.cancel();throw Error('size');}all.push(value);}}finally{rd.releaseLock()}const bytes=new Uint8Array(n);let p=0;for(const x of all){bytes.set(x,p);p+=x.length}return JSON.parse(new TextDecoder().decode(bytes));}
async function hashPassword(env,password,salt){
 const key=await crypto.subtle.importKey('raw',enc.encode(env.AUTH_PEPPER),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const salted=await crypto.subtle.sign('HMAC',key,enc.encode(password));
 const material=await crypto.subtle.importKey('raw',salted,'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:unhex(salt),iterations:100000,hash:'SHA-256'},material,256));
}
function loginName(v){return typeof v==='string'?v.trim().toLowerCase():'';}
function validLogin(s){return /^[a-z0-9_][a-z0-9_.-]{2,31}$/.test(s)}
function validPassword(s){return typeof s==='string'&&s.length>=10&&s.length<=128}
async function publicKey(jwk){
 if(!jwk||jwk.kty!=='EC'||jwk.crv!=='P-256'||typeof jwk.x!=='string'||typeof jwk.y!=='string'||jwk.x.length!==43||jwk.y.length!==43||jwk.d)throw Error('key');
 const clean={kty:'EC',crv:'P-256',x:jwk.x,y:jwk.y,ext:true,key_ops:['verify']};await crypto.subtle.importKey('jwk',clean,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);return JSON.stringify(clean);
}
async function rate(binding, key){try{return (await binding.limit({key})).success}catch{return false}}
async function makeDevice(db,userId,key,ts){let id=random(32);await db.prepare('INSERT INTO devices(id,user_id,public_key,expires) VALUES(?,?,?,?)').bind(id,userId,key,ts+DEVICE_TTL).run();return id}
async function getProgress(db,id){const row=await db.prepare('SELECT data,revision,updated_at FROM progress WHERE user_id=?').bind(id).first();return row?{state:JSON.parse(row.data),revision:row.revision,updatedAt:row.updated_at}:{state:null,revision:0,updatedAt:0}}
async function signedAuth(req,env,body,ts){
 const {device,nonce,time,payload,signature,action}=body;
 if(!validHex(device,64)||!validHex(nonce,32)||!Number.isSafeInteger(time)||Math.abs(time-ts)>120000||typeof payload!=='string'||payload.length>950000||!validHex(signature,128)||!['account','sync','logout','delete'].includes(action))return null;
 const row=await env.DB.prepare('SELECT d.user_id,d.public_key,d.expires,u.login FROM devices d JOIN users u ON d.user_id=u.id WHERE d.id=? AND d.expires>?').bind(device,ts).first();if(!row)return null;
 let key;try{key=await crypto.subtle.importKey('jwk',JSON.parse(row.public_key),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,unhex(signature),enc.encode(['rawdat:v1',device,nonce,time,action,await sha(payload)].join('|'))))return null;}catch{return null;}
 const inserted=await env.DB.prepare('INSERT OR IGNORE INTO proofs(device_id,nonce,expires) VALUES(?,?,?)').bind(device,nonce,ts+240000).run();if(inserted.meta.changes!==1)return null;
 await env.DB.prepare('DELETE FROM proofs WHERE expires<?').bind(ts).run();
 if(row.expires-ts<335*DAY)await env.DB.prepare('UPDATE devices SET expires=? WHERE id=?').bind(ts+DEVICE_TTL,device).run();
 return row;
}
export default {async fetch(req,env){
 const origin=req.headers.get('Origin');if(!ORIGINS.has(origin))return fail(req,403,'Доступ запрещён');
 const path=new URL(req.url).pathname;
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'}});
 if(req.method!=='POST'||!['/register','/login','/recover','/device'].includes(path))return fail(req,404,'Не найдено');
 if(!(req.headers.get('Content-Type')||'').startsWith('application/json'))return fail(req,415,'Неверный формат');
 const ip=req.headers.get('CF-Connecting-IP')||'unknown';if(!await rate(env.IP_LIMIT,ip))return fail(req,429,'Слишком много запросов. Попробуй позже.');
 let body;try{body=await read(req,path==='/device'?1000000:12000);if(!body||typeof body!=='object')throw Error('body')}catch{return fail(req,400,'Неверные или слишком большие данные')}
 const ts=Date.now(),db=env.DB;
 try {
 if(path!=='/device'){
 const login=loginName(body.login);if(!validLogin(login))return fail(req,400,'Логин: 3–32 латинских буквы или цифры');
 if(!validPassword(body.password))return fail(req,400,'Пароль: от 10 до 128 символов');
 if(!await rate(env.CRED_LIMIT,'ip:'+ip)||!await rate(env.CRED_LIMIT,'login:'+login))return fail(req,429,'Слишком много попыток. Попробуй через минуту.');
 let key;try{key=await publicKey(body.publicKey)}catch{return fail(req,400,'Устройство не поддерживает защищённый вход')}
 if(path==='/register'){
 const id=random(16),salt=random(16),password=await hashPassword(env,body.password,salt),recovery=random(20),recoveryHash=await sha(recovery);
 const inserted=await db.prepare('INSERT OR IGNORE INTO users(id,login,salt,password_hash,recovery_hash,created_at) VALUES(?,?,?,?,?,?)').bind(id,login,salt,password,recoveryHash,ts).run();if(inserted.meta.changes!==1)return fail(req,409,'Логин уже занят');
 return json(req,{userId:id,login,device:await makeDevice(db,id,key,ts),recovery,revision:0,state:null});
 }
 const user=await db.prepare('SELECT * FROM users WHERE login=?').bind(login).first();
 if(path==='/login'){
 const candidate=await hashPassword(env,body.password,user?.salt||'00000000000000000000000000000000');
 if(!user||!eq(candidate,user.password_hash))return fail(req,401,'Неверный логин или пароль');
 return json(req,{userId:user.id,login,device:await makeDevice(db,user.id,key,ts),...await getProgress(db,user.id)});
 }
 if(!validHex(body.recovery,40)||!user||!eq(await sha(body.recovery),user.recovery_hash))return fail(req,401,'Неверный логин или код восстановления');
 const salt=random(16),password=await hashPassword(env,body.password,salt),recovery=random(20),recoveryHash=await sha(recovery);
 const updated=await db.prepare('UPDATE users SET salt=?,password_hash=?,recovery_hash=? WHERE id=? AND recovery_hash=?').bind(salt,password,recoveryHash,user.id,user.recovery_hash).run();if(updated.meta.changes!==1)return fail(req,401,'Код уже использован');
 await db.prepare('DELETE FROM devices WHERE user_id=?').bind(user.id).run();
 return json(req,{userId:user.id,login,device:await makeDevice(db,user.id,key,ts),recovery,...await getProgress(db,user.id)});
 }
 const user=await signedAuth(req,env,body,ts);if(!user)return fail(req,401,'Вход не подтверждён');
 if(body.action==='account')return json(req,{userId:user.user_id,login:user.login,...await getProgress(db,user.user_id)});
 if(body.action==='logout'){await db.prepare('DELETE FROM devices WHERE id=?').bind(body.device).run();return json(req,{ok:true});}
 if(body.action==='delete'){const p=JSON.parse(body.payload);if(!validPassword(p.password))return fail(req,400,'Введи пароль');const u=await db.prepare('SELECT salt,password_hash FROM users WHERE id=?').bind(user.user_id).first();if(!u||!eq(await hashPassword(env,p.password,u.salt),u.password_hash))return fail(req,401,'Неверный пароль');await db.prepare('DELETE FROM users WHERE id=?').bind(user.user_id).run();return json(req,{ok:true});}
 const p=JSON.parse(body.payload);
 if(!Number.isSafeInteger(p.revision)||p.revision<0||!p.state||typeof p.state!=='object'||Array.isArray(p.state)||p.state.version!==4||typeof p.state.cards!=='object'||typeof p.state.decks!=='object')return fail(req,400,'Неверный формат прогресса');
 const data=JSON.stringify(p.state);if(enc.encode(data).length>850000)return fail(req,413,'Прогресс слишком большой для синхронизации');
 const result=p.revision===0?await db.prepare('INSERT OR IGNORE INTO progress(user_id,data,revision,updated_at) VALUES(?,?,1,?)').bind(user.user_id,data,ts).run():await db.prepare('UPDATE progress SET data=?,revision=revision+1,updated_at=? WHERE user_id=? AND revision=?').bind(data,ts,user.user_id,p.revision).run();
 if(result.meta.changes!==1)return json(req,{error:'Конфликт синхронизации',...await getProgress(db,user.user_id)},409);
 return json(req,{revision:p.revision+1,updatedAt:ts});
 }catch{return fail(req,503,'Сервис временно недоступен. Прогресс остаётся на устройстве.')}
}};