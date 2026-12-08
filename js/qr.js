/* Small QR code maker: byte mode, error level M, versions 1 to 5 (up to 84 characters).
   QRM("text") returns an array of rows, each row an array of 0 (light) and 1 (dark). */
(function(root){
var EXP=[],LOG=[];(function(){var x=1,i;for(i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(i=255;i<512;i++)EXP[i]=EXP[i-255]})();
function mul(a,b){return a&&b?EXP[LOG[a]+LOG[b]]:0}
function gen(n){var g=[1],i,j;for(i=0;i<n;i++){var h=[];for(j=0;j<=g.length;j++)h.push(0);for(j=0;j<g.length;j++){h[j]^=g[j];h[j+1]^=mul(g[j],EXP[i])}g=h}return g}
function rs(data,n){var g=gen(n),r=[],i;for(i=0;i<n;i++)r.push(0);data.forEach(function(d){var f=d^r[0];r.shift();r.push(0);for(i=0;i<n;i++)r[i]^=mul(g[i+1],f)});return r}
var T=[null,[10,[[1,16]]],[16,[[1,28]]],[26,[[1,44]]],[18,[[2,32]]],[24,[[2,43]]]];
function utf8(s){var o=[],i,c;s=unescape(encodeURIComponent(s));for(i=0;i<s.length;i++){c=s.charCodeAt(i);o.push(c)}return o}
function QRM(text){
 var bytes=utf8(String(text)),v,ecn,blocks,total;
 for(v=1;v<=5;v++){var b=T[v][1],t=0;b.forEach(function(x){t+=x[0]*x[1]});if(bytes.length<=Math.floor((t*8-12)/8)){ecn=T[v][0];blocks=b;total=t;break}}
 if(!ecn)throw new Error("QR text too long");
 var bits=[];function put(val,len){for(var i=len-1;i>=0;i--)bits.push((val>>>i)&1)}
 put(4,4);put(bytes.length,8);bytes.forEach(function(x){put(x,8)});
 var cap=total*8;put(0,Math.min(4,cap-bits.length));while(bits.length%8)bits.push(0);
 var cw=[],i,j;for(i=0;i<bits.length;i+=8){var x=0;for(j=0;j<8;j++)x=x*2+bits[i+j];cw.push(x)}
 for(i=0;cw.length<total;i++)cw.push(i%2?0x11:0xEC);
 var dat=[],ec=[],p=0;blocks.forEach(function(g){for(var k=0;k<g[0];k++){var d=cw.slice(p,p+g[1]);p+=g[1];dat.push(d);ec.push(rs(d,ecn))}});
 var out=[],mx=0;dat.forEach(function(d){mx=Math.max(mx,d.length)});
 for(i=0;i<mx;i++)dat.forEach(function(d){if(i<d.length)out.push(d[i])});
 for(i=0;i<ecn;i++)ec.forEach(function(e){out.push(e[i])});
 var N=17+4*v,M=[],F=[];for(i=0;i<N;i++){M.push([]);F.push([]);for(j=0;j<N;j++){M[i].push(0);F[i].push(0)}}
 function fn(r,c,d){if(r>=0&&c>=0&&r<N&&c<N){M[r][c]=d?1:0;F[r][c]=1}}
 function finder(r,c){for(var y=-1;y<=7;y++)for(var x=-1;x<=7;x++){var on=y>=0&&y<=6&&x>=0&&x<=6&&(y===0||y===6||x===0||x===6||(y>=2&&y<=4&&x>=2&&x<=4));fn(r+y,c+x,on)}}
 finder(0,0);finder(0,N-7);finder(N-7,0);
 for(i=8;i<N-8;i++){fn(6,i,i%2===0);fn(i,6,i%2===0)}
 if(v>1){var a=N-7;for(var y=-2;y<=2;y++)for(var x=-2;x<=2;x++)fn(a+y,a+x,Math.max(Math.abs(x),Math.abs(y))!==1)}
 // reserve the format areas
 for(i=0;i<9;i++){F[8][i]=1;F[i][8]=1}for(i=0;i<8;i++){F[8][N-1-i]=1;F[N-1-i][8]=1}fn(N-8,8,1);
 // place data bits (zig-zag from the bottom right)
 var bi=0,up=true,c,r,k;for(c=N-1;c>0;c-=2){if(c===6)c=5;for(k=0;k<N;k++){r=up?N-1-k:k;for(j=0;j<2;j++){var cc=c-j;if(!F[r][cc]){var bit=bi<out.length*8?(out[bi>>3]>>>(7-(bi&7)))&1:0;bi++;M[r][cc]=bit}}}up=!up}
 function maskOn(m,r,c){switch(m){case 0:return(r+c)%2===0;case 1:return r%2===0;case 2:return c%3===0;case 3:return(r+c)%3===0;case 4:return(Math.floor(r/2)+Math.floor(c/3))%2===0;case 5:return(r*c)%2+(r*c)%3===0;case 6:return((r*c)%2+(r*c)%3)%2===0;default:return((r+c)%2+(r*c)%3)%2===0}}
 function build(m){var Q=M.map(function(row){return row.slice()}),y,x;
  for(y=0;y<N;y++)for(x=0;x<N;x++)if(!F[y][x]&&maskOn(m,y,x))Q[y][x]^=1;
  var d=m,rem=d,q;for(q=0;q<10;q++)rem=(rem<<1)^((rem>>>9)*0x537);var fb=((d<<10)|rem)^0x5412;
  function g(n){return(fb>>>n)&1}
  for(q=0;q<=5;q++)Q[q][8]=g(q);Q[7][8]=g(6);Q[8][8]=g(7);Q[8][7]=g(8);for(q=9;q<15;q++)Q[8][14-q]=g(q);
  for(q=0;q<8;q++)Q[8][N-1-q]=g(q);for(q=8;q<15;q++)Q[N-15+q][8]=g(q);Q[N-8][8]=1;return Q}
 function pen(Q){var s=0,y,x,run,dark=0;
  for(y=0;y<N;y++){run=1;for(x=1;x<N;x++){if(Q[y][x]===Q[y][x-1])run++;else{if(run>=5)s+=run-2;run=1}}if(run>=5)s+=run-2}
  for(x=0;x<N;x++){run=1;for(y=1;y<N;y++){if(Q[y][x]===Q[y-1][x])run++;else{if(run>=5)s+=run-2;run=1}}if(run>=5)s+=run-2}
  for(y=0;y<N-1;y++)for(x=0;x<N-1;x++){var z=Q[y][x];if(z===Q[y][x+1]&&z===Q[y+1][x]&&z===Q[y+1][x+1])s+=3}
  var P=[1,0,1,1,1,0,1,0,0,0,0],R=[0,0,0,0,1,0,1,1,1,0,1];
  function chk(get){for(var a=0;a<=N-11;a++){var m1=true,m2=true;for(var t=0;t<11;t++){if(get(a+t)!==P[t])m1=false;if(get(a+t)!==R[t])m2=false}if(m1||m2)s+=40}}
  for(y=0;y<N;y++)chk(function(t){return Q[y][t]});for(x=0;x<N;x++)chk(function(t){return Q[t][x]});
  for(y=0;y<N;y++)for(x=0;x<N;x++)dark+=Q[y][x];var k=Math.floor(Math.abs(dark*20-N*N*10)/(N*N));s+=k*10;return s}
 var best=null,bs=1e9,m;for(m=0;m<8;m++){var Q=build(m),sc=pen(Q);if(sc<bs){bs=sc;best=Q}}
 return best}
if(typeof module!=="undefined"&&module.exports)module.exports=QRM;else root.QRM=QRM;
})(this);
