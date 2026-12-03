import fs from"node:fs";
const e=process.env,I=e.MAKEFUN_INPUT_DIR||"/input",O=e.MAKEFUN_OUTPUT_DIR||"/output";
const K=v=>v&&typeof v=="object";
const b=v=>v===!0||v===!1;
const G=Math.min,Z=Math.max;
const J=s=>s.toLowerCase();
const E=["#VALUE!","#REF!","#N/A","#NUM!","#DIV/0!","#NAME?","#CIRC!"];
const R=(r,c)=>(r-1)*26+c,D=i=>[i/26+1|0,i%26],T2=Math.trunc;
const F=s=>{let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(s);return m?R(+m[2],m[1].charCodeAt(0)%32-1):-1};
let S="",P=0;const M=new Map;
const N=x=>{let k=JSON.stringify(x);return M.get(k)||(M.set(k,x),x)};
const sk=()=>{while(S[P]==" ")P++};
function st(){let m=/^"((?:""|[^"])*)"/.exec(S.slice(P));P+=m[0].length;return m[1].replace(/""/g,'"')}
function pr(){sk();let c=S[P];
if(c=='"')return st();
if(c=="("){P++;let e=pa(0);P++;return e}
if(c>="0"&&c<="9"){let j=P;while(S[P]>="0"&&S[P]<="9"||S[P]==".")P++;return+S.slice(j,P)}
if(c&&/[A-Za-z$]/.test(c)){let m=/^[\w$]+/.exec(S.slice(P)),w=m[0];P+=w.length;let r=F(w);
if(r>=0){sk();if(S[P]==":"){P++;sk();let q=/^\$?[A-Za-z]+\$?\d+/.exec(S.slice(P)),a=D(r),b=D(F(q[0]));P+=q[0].length;return N(["g",G(a[0],b[0]),G(a[1],b[1]),Z(a[0],b[0]),Z(a[1],b[1])])}return N(["r",r])}
let u=w.toUpperCase();if(u=="TRUE"||u=="FALSE")return u=="TRUE";
sk();if(S[P]=="("){P++;let a=[];sk();for(;S[P]!=")";){a.push(pa(0));if(S[P]==",")P++}P++;return N(["c",u,a])}
}
return N(["e",5])}
function un(){sk();let c=S[P];if("+-".includes(c)){P++;let e=un();return c=="-"?N(["u",e]):e}let e=pr();sk();while(S[P]=="%"){P++;e=N(["p",e]);sk()}return e}
function pa(d){let e=un();for(;;){let m=/^([<>=]+|[&+\-*\/^])/.exec(S.slice(P));if(!m)break;let o=m[0],p=+"111233445"["=<>&+-*/^".indexOf(o[0])]||1;if(p<d)break;P+=o.length;e=N([o,e,pa(p+1)])}return e}
let Y=new Map;
function V(i){let c=Y.get(i);if(c===undefined)return null;if(!Array.isArray(c))return c;let v;try{v=ev(c)}catch(e){v={e}}Y.set(i,v);return v}
function T(v){if(K(v))throw v.e;if(v===null)return 0;if(v===+v)return v;if(b(v))return v?1:0;let m=/^([+-]?[\d.eE+-]+)(%)?$/.exec(v.trim()),x=m&&+m[1];if(!m||x!==x)throw 0;return m[2]?x/100:x}
function X(v){if(K(v))throw v.e;return v===null?"":""+v===v?v:b(v)?v?"TRUE":"FALSE":""+ +v.toPrecision(15)}
function B(v){if(K(v))throw v.e;if(b(v))return v;if(v===null)return!1;if(v===+v)return v!==0;let s=J(v.trim());if(s=="true")return!0;if(s=="false")return!1;throw 0}
function C(a,b){a=a===null?(b===+b?0:""+b===b?"":!1):a;b=b===null?(a===+a?0:""+a===a?"":!1):b;let x=(typeof a)[0],y=(typeof b)[0];if(x!=y)return x=="n"||y=="b"?-1:1;if(x=="s"){a=J(a);b=J(b)}return(a>b)-(a<b)}
const H=r=>{if(isFinite(r))return r;throw 3};
function ev(n){if(typeof n!="object")return n;let t=n[0];
if(t=="e")throw n[1];
if(t=="r"){let v=V(n[1]);if(K(v))throw v.e;return v}
if(t=="g")throw 0;
if(t=="p"||t=="u"){let v=T(ev(n[1]));return t=="p"?v/100:-v}
if(t=="&")return X(ev(n[1]))+X(ev(n[2]));
if("=<>".includes(t[0])){let a=ev(n[1]);if(K(a))throw a.e;let b=ev(n[2]);if(K(b))throw b.e;let c=C(a,b);return t=="="?c==0:t=="<>"?c!=0:t=="<"?c<0:t==">"?c>0:t=="<="?c<=0:c>=0}
if(t=="c")return L(n[1],n[2]);
let a=T(ev(n[1])),b=T(ev(n[2]));
if(t=="+"||t=="-"||t=="*")return H(t=="+"?a+b:t=="-"?a-b:a*b);
if(t=="/"){if(!b)throw 4;return H(a/b)}
if(!a){if(!b)throw 3;if(b<0)throw 4}return H(a**b)}
function W(n){let o=[];for(let r=n[1];r<=n[3];r++)for(let c=n[2];c<=n[4];c++)o.push(R(r,c));return o}
function Q(n,o){if(!Array.isArray(n))return;let t=n[0];if(t=="r")return o.push(n[1]);if(t=="g")return o.push(...W(n));for(let x of n)Q(x,o)}
function BC(){let g={};for(let[i,c]of Y)if(Array.isArray(c)){let s=[];Q(c,s);g[i]=s}for(let k in g){let i=+k,s=new Set,q=[...g[k]];while(q.length){let x=q.pop();if(x==i){Y.set(i,{e:6});break}if(s.has(x))continue;s.add(x);q.push(...(g[x]||[]))}}}
function U(n){return!Array.isArray(n)?null:n[0]=="r"?[n[1]]:n[0]=="g"?W(n):null}
function DM(n){return n[0]=="r"?[1,1,...D(n[1])]:[n[3]-n[1]+1,n[4]-n[2]+1,n[1],n[2]]}
function AL(x){let s=U(x);if(s)return[1,s.map(V)];try{return[0,[ev(x)]]}catch(e){return[0,[{e}]]}}
function AR(a,l,h){if(a.length<l||a.length>h)throw 0}
function VV(a){let v=ev(a[0]);if(K(v))throw v.e;if(v===null)throw 2;return v}
function L(f,a){
if(f=="IF"){AR(a,2,3);return B(ev(a[0]))?ev(a[1]):a.length>2?ev(a[2]):!1}
if(/^(SUM|AVERAGE|MIN|MAX|COUNT)$/.test(f)){AR(a,1,1e9);let q=[];for(let x of a){let[r,vs]=AL(x);for(let v of vs){if(K(v)){if(f!="COUNT")throw v.e}else if(v===+v)q.push(v);else if(!r){if(f=="COUNT"){if(b(v))q.push(1);else if(""+v===v){try{T(v);q.push(1)}catch(e){}}}else q.push(T(v))}}}if(f=="COUNT")return q.length;let s=0;for(let n of q)s+=n;s=H(s);if(f=="SUM")return s;if(f=="AVERAGE"){if(!q.length)throw 4;return s/q.length}return q.length?f=="MIN"?G(...q):Z(...q):0}
if(f=="CONCAT"){AR(a,1,1e9);return a.map(x=>AL(x)[1].map(X).join("")).join("")}
if(f=="LEFT"||f=="RIGHT"){AR(a,1,2);let t=X(ev(a[0])),n=a.length>1?T2(T(ev(a[1]))):1;if(n<0)throw 0;return f=="LEFT"?t.slice(0,n):n?t.slice(-n):""}
if(f=="LEN"){AR(a,1,1);return X(ev(a[0])).length}
if(f=="DATE"){AR(a,3,3);let y=a.map(x=>T2(T(ev(x))));if(y[0]<1900||y[0]>9999)throw 3;let s=Math.round(Date.UTC(y[0],y[1]-1,y[2])/864e5+25569);if(s<61||s>2958465)throw 3;return s}
if(f=="YEAR"||f=="MONTH"||f=="DAY"){AR(a,1,1);let n=T(ev(a[0]))|0;if(n<61||n>2958465)throw 3;let d=new Date((n-25569)*864e5);return f=="YEAR"?d.getUTCFullYear():f=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
if(f=="VLOOKUP"){AR(a,2,4);let v=VV(a);if(!U(a[1]))throw 0;let c=T2(T(ev(a[2]))),p=a.length>3?B(ev(a[3])):!0;let d=DM(a[1]);if(c<1)throw 0;if(c>d[1])throw 1;return L("INDEX",[a[1],L("MATCH",[v,N(["g",d[2],d[3],d[2]+d[0]-1,d[3]]),+p]),c])}
if(f=="INDEX"){AR(a,2,3);if(!U(a[0]))throw 0;let d=DM(a[0]),r=1,c=1,v=T2(T(ev(a[1])));if(a.length==2){if(d[0]==1&&d[1]>1)c=v;else r=v}else{r=v;c=T2(T(ev(a[2])))}if(r<1||c<1)throw 0;if(r>d[0]||c>d[1])throw 1;return V(R(d[2]+r-1,d[3]+c-1))}
if(f=="MATCH"){AR(a,2,3);let v=VV(a);let s=U(a[1]);if(!s)throw 0;let t=a.length>2?Math.sign(T(ev(a[2]))):1;let d=DM(a[1]);if(d[0]>1&&d[1]>1)throw 2;let i=-1;for(let j=0;j<s.length;j++){let x=V(s[j]);if(x===null||K(x)||typeof x!==typeof v)continue;let cc=C(x,v);if(!t){if(!cc){i=j;break}}else{if(t>0?cc>0:cc<0)break;i=j}}if(i<0)throw 2;return i+1}
throw 5}
const FM=v=>K(v)?E[v.e]:v===null?"0":v===+v?v:b(v)?v?"TRUE":"FALSE":JSON.stringify(v);
for(let id of fs.readdirSync(I)){Y=new Map();let q=[];for(let ln of fs.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){if(!ln)continue;let w=ln.split("\t"),cid=F(w[0]),ct=w[1];if(cid<0)continue;if(ct[0]=="="){S=ct.slice(1);P=0;Y.set(cid,pa(0));q.push(w[0])}else Y.set(cid,/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct=="TRUE"||ct=="FALSE"?ct=="TRUE":ct[0]=="'"?ct.slice(1):ct)}BC();fs.mkdirSync(O+"/"+id,{recursive:!0});fs.writeFileSync(O+"/"+id+"/values.txt",q.map(r=>r+"\t"+FM(V(F(r)))+"\n").join(""))}
