import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const S=c=>c.reduceRight((a,v)=>[v+a[0],...a],[0]);
const N=(c,s,b,r)=>b>=c.length?0:r>0?c[b]-r+s[b+1]+c.length-b-1:s[b]+c.length-b-1;
const T=(c,s,b,r,v,p,L)=>{let B=b,R=r;if(v){if(b>=c.length||++R>c[b])return 0}else if(r){if(r!==c[b])return 0;B++;R=0}return N(c,s,B,R)<=L-p-1?[B,R]:0};
for(const d of readdirSync(I).sort()){
const A=readFileSync(I+'/'+d+'/puzzle.txt','utf8').split('\n').map(s=>(s.match(/\d+/g)||[]).map(Number));
const W=A[0][0],H=A[0][1],R=A.slice(1,1+H),C=A.slice(1+H,1+H+W);
const RS=R.map(S),CS=C.map(S),n=W*H,g=new Uint8Array(n),cb=new Int16Array(W),cr=new Int16Array(W);
let Z=0,D=0;const K=5000000;
const ap=(y,a,b,f)=>{if(++Z>K)return 0;const q=[];for(let x=a;x<b;x++){const v=f(x),t=T(C[x],CS[x],cb[x],cr[x],v,y,H);if(!t){for(const z of q){cb[z[0]]=z[1];cr[z[0]]=z[2]}return 0}q.push([x,cb[x],cr[x]]);cb[x]=t[0];cr[x]=t[1];g[y*W+x]=v}return q};
const rs=s=>{for(const z of s){cb[z[0]]=z[1];cr[z[0]]=z[2]}};
const rw=y=>{if(D||Z>K)return;if(y===H){D=1;return}Z++;gn(y,0,0)};
const gn=(y,i,p)=>{if(D||Z>K)return;const c=R[y],k=c.length;
if(i===k){const q=ap(y,p,W,()=>0);if(q){rw(y+1);if(!D)rs(q)}return}
const m=W-(RS[y][i]+k-i-1);
for(let s=p;s<=m;s++){const e=Math.min(s+c[i]+1,W),q=ap(y,p,e,x=>x<s?0:x<s+c[i]?1:0);if(q){gn(y,i+1,s+c[i]+1);if(!D)rs(q)}if(D||Z>K)return}};
rw(0);
let o='';for(let t=0;t<n;t++){o+=g[t]?'#':'.';if(t%W===W-1)o+='\n'}
mkdirSync(O+'/'+d,{recursive:true});writeFileSync(O+'/'+d+'/solution.txt',o);
}
