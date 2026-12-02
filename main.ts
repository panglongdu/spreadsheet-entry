import fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),Q=v=>v&&typeof v.e=='string',D=Math.floor,TH=e=>{throw e};
const V0='#VALUE!',N0='#NUM!',A0='#N/A',D0='#DIV/0!';
const A=s=>[s.charCodeAt()-64,+s.slice(1)];
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const Y=[x=>+x,x=>x.slice(1,-1),x=>x.replaceAll('$',''),x=>x.toUpperCase(),x=>x];
const K=s=>{const t=[];let a=0,m;while(a<s.length){R.lastIndex=a;m=R.exec(s);if(!m)break;a=R.lastIndex;let i=1;while(m[i]===undefined)i++;t.push(['nsrwo'[i-1],Y[i-1](m[i])]);}return t;};
const P=s=>{const t=K(s);let i=0;
const o=v=>t[i]?.[0]==='o'&&t[i][1]===v;
const M=()=>{const q=t[i++];if(!q)throw 0;
if(q[0]==='n'||q[0]==='s')return['l',q[1]];
if(q[0]==='r'){const p=q[1].split(':'),a=A(p[0]),b=p[1]&&A(p[1]);return b?['g',[a[0],a[1],b[0],b[1]]]:['r',a[0],a[1]];}
if(q[0]==='w'){if(o('(')){i++;const a=[];while(!o(')')){a.push(W(0));if(o(','))i++;}if(!o(')'))throw 0;i++;return['f',q[1],a];}return q[1] in{TRUE:1,FALSE:1}?['l',q[1]==='TRUE']:['n',q[1]];}
if(q[1]==='('){const e=W(0);if(!o(')'))throw 0;i++;return e;}
throw 0;};
const U=()=>{let a=o('-')||o('+')?['u',t[i++][1],U()]:M();while(o('%')){i++;a=['p',a];}return a;};
const O2=['=<><><=>=','&','+-','*/','^'];
const W=l=>{if(l>4)return U();let a=W(l+1);while(t[i]?.[0]==='o'&&O2[l].includes(t[i][1])){const p=t[i++][1];a=['b',p,a,W(l+1)];}return a;};
const z=W(0);if(t[i])throw 0;return z;}
const H=X=>{const m=[],Z=[];
for(const l of X.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,w]=A(r),f=s[0]==='=';m[w*32+c]={a:f?P(s.slice(1)):null,v:f?void 0:s[0]==="'"?s.slice(1):s in{TRUE:1,FALSE:1}?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s};if(f)Z.push(r);}
const S=new Set();
const v=(c,r)=>{const x=m[r*32+c];if(!x||!x.a)return x?x.v:null;if(x.v===void 0){if(S.has(x))TH(E('#CIRC!'));S.add(x);try{const y=ev(x.a);x.v=y==null?0:y;}catch(e){x.v=e;}S.delete(x);}return x.v;};
const fn=y=>isFinite(y)?y:E(N0);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=y=>y===+y?y:y==null?0:Q(y)?TH(y):y===true||y===false?y?1:0:(q=>q?q[2]?+q[1]/100:+q[1]:TH(E(V0)))(NT.exec(y));
const T=y=>typeof y==='string'?y:y==null?'':Q(y)?TH(y):y===true||y===false?y?'TRUE':'FALSE':''+ +y.toPrecision(15);
const B=y=>y===true||y===false?y:Q(y)?TH(y):y==null?false:y===+y?y!==0:({TRUE:true,FALSE:false})[y.toUpperCase()]??TH(E(V0));
const rk=y=>y===+y?0:typeof y==='string'?1:2;
const od=(a,b)=>{const e=(v,o)=>v==null?[0,'',false][rk(o)]:v;a=e(a,b);b=e(b,a);const p=rk(a),q=rk(b);return p!==q?p<q?-1:1:p===1?(a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b)):(a>b)-(a<b);};
const q=n=>n[0]==='g'?n[1]:null;
const cs=z=>{const o=[];for(let r=z[1];r<=z[3];r++)for(let c=z[0];c<=z[2];c++)o.push(v(c,r));return o;};
const lk=(y,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x==null||Q(x)||rk(x)!==rk(y))continue;const o=od(x,y);if(t===0){if(o===0)return j;}else if(t===1?o<=0:o>=0)f=j;else break;}return f;};
const w=Math.trunc;
const u=a=>N(ev(a));
const AC=(a,l,h)=>a.length<l|a.length>h;
const TB=(a,l,h,j)=>{if(AC(a,l,h))TH(E(V0));const n=a[j],z=q(n)||(n[0]==='r'?[n[1],n[2],n[1],n[2]]:null);if(!z)TH(E(V0));return z;};
const Z2=(a,f)=>{const o=[];for(const x of a){const z=q(x);for(const y of z?cs(z):[ev(x)]){const t=z?y:N(y);if(Q(t))TH(t);if(t===+t)o.push(t);}}return f(o);};
const sd=(a,l)=>{if(AC(a,1,2))return E(V0);const t=T(ev(a[0]));const n=a[1]?w(u(a[1])):1;if(n<0)return E(V0);return l?t.slice(0,n):n?t.slice(-n):'';};
const pt=(a,j)=>{if(a.length!==1)return E(V0);let n=D(N(ev(a[0])));if(n<61|n>2958465)return E(N0);const d=new Date(864e5*(n-25569));return+d.toISOString().slice(0,10).split('-')[j];};
const G={
SUM:a=>Z2(a,x=>fn(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>Z2(a,x=>x.length?fn(x.reduce((s,y)=>s+y,0)/x.length):E(D0)),
MIN:a=>Z2(a,x=>x.length?Math.min(...x):0),
MAX:a=>Z2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const z=q(x);if(z){for(const y of cs(z))if(y===+y)n++;continue;}let y;try{y=ev(x);}catch(e){continue;}if(y===+y||typeof y==='boolean'||(typeof y==='string'&&NT.test(y)))n++;}return n;},
IF:a=>{if(AC(a,2,3))return E(V0);const c=B(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{const y=ev(a[0]);if(Q(y))return y;if(y==null)return E(A0);const z=TB(a,3,4,1);const c=w(u(a[2]));const p=a[3]?B(ev(a[3])):true;if(c<1|c>z[2]-z[0]+1)return E(c<1?V0:'#REF!');const j=lk(y,cs([z[0],z[1],z[0],z[3]]),p?1:0);return j<0?E(A0):v(z[0]+c-1,z[1]+j);},
INDEX:a=>{const z=TB(a,2,3,0);let r=w(u(a[1]));let c=a[2]?w(u(a[2])):1;if(!a[2]&&z[1]===z[3]&&z[2]>z[0]){c=r;r=1;}if(r<1|c<1|r>z[3]-z[1]+1|c>z[2]-z[0]+1)return E(r<1|c<1?V0:'#REF!');return v(z[0]+c-1,z[1]+r-1);},
MATCH:a=>{const y=ev(a[0]);if(Q(y))return y;if(y==null)return E(A0);const z=TB(a,2,3,1);let t=a[2]?w(u(a[2])):1;t=Math.sign(t);if(z[1]!==z[3]&&z[0]!==z[2])return E(A0);const j=lk(y,cs(z),t);return j<0?E(A0):j+1;},
CONCAT:a=>{let s='';for(const x of a){const z=q(x);for(const y of z?cs(z):[ev(x)])s+=T(y);}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return E(V0);return T(ev(a[0])).length;},
DATE:a=>{if(a.length!==3)return E(V0);const[y,m,d]=a.map(x=>w(u(x)));if(y<1900|y>9999)return E(N0);const o=y*12+(m-1),e=D(o/12),s=Date.UTC(e,o-e*12,d)/864e5+25569;return s<61|s>2958465?E(N0):s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{const k=n[0];
if(k==='l')return n[1];
if(k==='r')return v(n[1],n[2]);
if(k==='g'||k==='n')return E(k==='g'?V0:'#NAME?');
if(k==='u'){const y=ev(n[2]);if(n[1]==='+')return y;const x=N(y);return x===0?0:-x;}
if(k==='p'){const x=N(ev(n[1]));return x/100;}
if(k==='f')return(G[n[1]]||(_=>E('#NAME?')))(n[2]);
return bn(n[1],ev(n[2]),ev(n[3]));}
function bn(o,a,b){
if(o==='&')return T(a)+T(b);
if('<>='.includes(o[0])){if(Q(a))return a;if(Q(b))return b;const d=od(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0;}
const x=N(a),y=N(b);
if(o==='/')return y===0?E(D0):fn(x/y);
if(o==='^'){const p=x**y;return x===0?y===0?E(N0):y<0?E(D0):0:Number.isNaN(p)?E(N0):fn(p);}
return fn(o==='+'?x+y:o==='-'?x-y:x*y);}
const s=Z.map(r=>{const[c,w]=A(r),y=v(c,w);return r+'\t'+(Q(y)?y.e:y===true||y===false?(y?'TRUE':'FALSE'):typeof y==='string'?JSON.stringify(y):y==null?'0':''+y);}).join('\n');return s?s+'\n':'';}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',H(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
