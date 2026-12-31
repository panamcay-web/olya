// QR Model 2, Version 5-L, byte mode, mask 0. ISO/IEC 18004 layout.
function qrSvg(text) {
 const bytes=Array.from(new TextEncoder().encode(text)), n=37, capacity=108;
 if(bytes.length>106) throw Error("QR content too long");
 const bits=[];const append=(v,k)=>{for(let i=k-1;i>=0;i--)bits.push((v>>>i)&1)};
 append(4,4);append(bytes.length,8);for(const b of bytes)append(b,8);
 append(0,Math.min(4,capacity*8-bits.length));while(bits.length%8)bits.push(0);
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));
 for(let pad=0;data.length<capacity;pad++)data.push(pad%2?17:236);
 const mul=(a,b)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((b>>>i)&1)*a;}return z;};
 const div=Array(26).fill(0);div[25]=1;let root=1;
 for(let i=0;i<26;i++){for(let j=0;j<26;j++){div[j]=mul(div[j],root);if(j<25)div[j]^=div[j+1];}root=mul(root,2);}
 const rem=Array(26).fill(0);for(const b of data){const f=b^rem.shift();rem.push(0);for(let j=0;j<26;j++)rem[j]^=mul(div[j],f);}
 const code=data.concat(rem),m=Array.from({length:n},()=>Array(n).fill(false)),fn=Array.from({length:n},()=>Array(n).fill(false));
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<n&&y<n){m[y][x]=!!v;fn[y][x]=true;}};
 for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
 const finder=(x,y)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(x+dx,y+dy,d!==2&&d!==4);}};
 finder(3,3);finder(n-4,3);finder(3,n-4);
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(30+dx,30+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
 const format=0x77c4,bit=i=>((format>>>i)&1)!==0;
 for(let i=0;i<=5;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));
 for(let i=9;i<15;i++)set(14-i,8,bit(i));
 for(let i=0;i<8;i++)set(n-1-i,8,bit(i));for(let i=8;i<15;i++)set(8,n-15+i,bit(i));set(8,n-8,true);
 let i=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<n;v++){const y=((right+1)&2)===0?n-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(!fn[y][x]){let b=i<code.length*8?((code[i>>>3]>>>(7-(i&7)))&1):0;m[y][x]=Boolean(b)^((x+y)%2===0);i++;}}}}
 let path='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h45v45H0z"/><path fill="#101c21" d="'+path+'"/></svg>';
}
