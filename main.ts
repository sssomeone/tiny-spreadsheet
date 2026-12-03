import{mkdirSync as k,readdirSync as e,readFileSync as f,writeFileSync as h}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),Q=v=>v?.e,K=x=>isFinite(x)?x:U,W=v=>Math.trunc(v),[A,U,B,L,J,N]=['#VALUE!','#NUM!','#N/A','#DIV/0!','#REF!','#NAME?'].map(E);
const G=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w[\w.]*)|([<>]=|<>|[-+*/^&=<>%(),]))/g;
function P(s){const t=[...s.matchAll(G)];let i=0;const o=v=>t[i]?.[5]==v,b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],[a,n()]];return a},p=()=>{const z=t[i++];if(z[1])return['l',+z[1]];if(z[2])return['l',z[2].slice(1,-1).replaceAll('""','"')];if(z[3]){const q=z[3].replace(/\$/g,'').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]),a=q[0],d=q[1]||a;return['g',Math.min(a[0],d[0]),Math.min(a[1],d[1]),Math.max(a[0],d[0]),Math.max(a[1],d[1])]}if(z[4]){const w=z[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(c());o(',')&&i++}i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w]}const e=c();i++;return e},u=()=>{let a=o('-')||o('+')?['u',t[i++][5],u()]:p();while(o('%')){i++;a=['p',0,a]}return a},c=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'<>=<=');return c()}
function V(x){const M=new Map(),R=[];for(const l of x.split('\n'))if(l){const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),d={c,r,f};if(s[0]=='='){d.a=P(s.slice(1));R.push(d)}else d.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,d)}
for(const f of R){const S=[],T=[f.a];while(T.length){const n=T.pop(),k=n[0];if(k=='g'){for(const g of R)if(!(g.c<n[1]|g.c>n[3]|g.r<n[2]|g.r>n[4]))S.push(g)}else T.push(...(k=='f'||k=='b'?n[2]:k=='u'||k=='p'?[n[2]]:[]))}f.d=S}
for(const f of R){const S=[],T=[...f.d];while(T.length){const z=T.pop();if(z===f){f.z=1;break}if(!S.includes(z)){S.push(z);T.push(...z.d)}}}
const gv=(c,r)=>{const d=M.get(r*32+c);if(!d)return null;if(!d.a)return d.v;if(d.z)return E('#CIRC!');if(d.v!==undefined)return d.v;try{d.v=ev(d.a)??0}catch(e){d.v=e}return d.v};
const Y=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(v===null)return 0;if(Q(v))throw v;if(typeof v!='string')return+v;const m=Y.exec(v);if(!m)throw A;return m[2]==='%'?+m[1]/100:+m[1]};
const tx=v=>{if(Q(v))throw v;return v===null?'':typeof v=='string'?v:+v===v?+v.toPrecision(15)+'':v?'TRUE':'FALSE'};
const tb=v=>{if(Q(v))throw v;if(v===null)return false;if(typeof v=='string'){const w={TRUE:1,FALSE:0}[v.toUpperCase()];if(w===undefined)throw A;return w}return!!v};
const rk=v=>+v===v?0:typeof v=='string'?1:2;
const od=(a,b)=>{a??=[0,'',false][rk(b)];b??=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n:null;
const cl=q=>{const o=[];for(let r=q[2]-1;++r<=q[4];)for(let c=q[1]-1;++c<=q[3];)o.push(gv(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?cl(q):[tn(ev(x))]){if(Q(v))throw v;if(!q||+v===v)o.push(v)}}return o};
const lk=(v,q,t)=>{let f=-1,k=0;for(const x of cl(q)){if(x!==null&&!Q(x)&&rk(x)===rk(v)){const o=od(x,v);if(!o&&!t)return k;if(t&&o*t>0)break;if(t)f=k}k++}return f};
const ag=(a,f)=>f(nm(a));
const ct=(a,n,m)=>{if(a.length<n|a.length>m)throw A};
let vv;const vq=(a,n,m)=>{ct(a,n,m);vv=ev(a[0]);if(Q(vv))return vv;if(vv===null)return B;const q=rc(a[1]);return q||A};
const fn={
SUM:a=>ag(a,x=>K(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?K(x.reduce((s,v)=>s+v,0)/x.length):L),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)])if(+v===v)n++;else if(!q&&!Q(v)&&(typeof v=='boolean'||typeof v=='string'&&Y.test(v)))n++}return n},
IF:a=>{ct(a,2,3);const c=tb(ev(a[0]));return c?ev(a[1]):a.length>2?ev(a[2]):false},
VLOOKUP:a=>{const q=vq(a,3,4);if(Q(q))return q;const c=W(tn(ev(a[2])));const p=a[3]?tb(ev(a[3])):true;if(c<1)return A;if(c>q[3]-q[1]+1)return J;const k=lk(vv,['g',q[1],q[2],q[1],q[4]],p?1:0);if(k<0)return B;return gv(q[1]+c-1,q[2]+k)},
INDEX:a=>{ct(a,2,3);const q=rc(a[0]);if(!q)return A;let r=W(tn(ev(a[1])));let c=a[2]?W(tn(ev(a[2]))):1;if(!a[2]&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1|c<1)return A;if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)return J;return gv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const q=vq(a,2,3);if(Q(q))return q;let t=1;if(a[2]){t=W(tn(ev(a[2])));t=Math.sign(t)}if(q[2]-q[4]&&q[1]-q[3])return B;const k=lk(vv,q,t);return k<0?B:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)])s+=tx(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{ct(a,1,1);return tx(ev(a[0])).length},
DATE:a=>{ct(a,3,3);const p=a.map(x=>W(tn(ev(x))));const[y,m,d]=p;if(y<1900|y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61|s>2958465)return U;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){ct(a,1,2);const t=tx(ev(a[0]));const n=a[1]?W(tn(ev(a[1]))):1;if(n<0)return A;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){ct(a,1,1);let n=tn(ev(a[0]));if((n=Math.floor(n))<61|n>2958465)return U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return!(n[1]-n[3]|n[2]-n[4])?gv(n[1],n[2]):A;if(k==='n')return N;if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return x===0?0:-x}if(k==='p'){const x=tn(ev(n[2]));return x/100}if(k==='f')return fn[n[1]]?fn[n[1]](n[2]):N;return bn(n[1],ev(n[2][0]),ev(n[2][1]))}
function bn(op,a,b){if(op==='&')return tx(a)+tx(b);if('=<>'.includes(op[0])){if(Q(a))return a;if(Q(b))return b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=tn(a),y=tn(b);if(op==='^'){if(!x&&!y)return U;if(!x&&y<0)return L;const p=x**y;return p!==p?U:K(p)}if(op==='/')return y?K(x/y):L;return K({'+':x+y,'-':x-y}[op]??x*y)}
const fm=v=>Q(v)?v.e:v===true?'TRUE':v===false?'FALSE':JSON.stringify(v);
return R.map(d=>d.f+'\t'+fm(gv(d.c,d.r))+'\n').join('')}
for(const id of e(I)){const o=O+'/'+id;k(o,{recursive:true});h(o+'/values.txt',V(f(I+'/'+id+'/workbook.txt','utf8')))}
