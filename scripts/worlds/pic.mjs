import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
const art=fileURLToPath(new URL('../../assets/art/',import.meta.url));
// Real pixel size from the WebP header, so width and height are never guessed.
export function size(file){
 const b=fs.readFileSync(art+file),k=b.toString('latin1',12,16);
 if(k==='VP8X')return [b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1];
 if(k==='VP8L'){const n=b.readUInt32LE(21);return [(n&16383)+1,(n>>14&16383)+1];}
 return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];
}
// <img> for assets/art/<name>.webp. Uses <name>-s.webp on phones when it exists. Without alt text it is decoration.
export function pic(name,{alt='',cls='',lazy=true,sizes='100vw',attrs=''}={}){
 const [w,h]=size(name+'.webp'),small=fs.existsSync(`${art}${name}-s.webp`);
 return `<img${cls?` class="${cls}"`:''} src="assets/art/${name}.webp"${small?` srcset="assets/art/${name}-s.webp ${size(name+'-s.webp')[0]}w, assets/art/${name}.webp ${w}w" sizes="${sizes}"`:''} alt="${alt}" width="${w}" height="${h}"${lazy?' loading="lazy"':''} decoding="async"${attrs?' '+attrs:''}>`;
}
// A painting that comes alive (assets/js/scene.js). Needs <name>-depth.webp beside it; alt light is optional.
export function scene(name,{alt='',cls='',light='',when='',fx='',line='',move='',lazy=false,sizes='100vw'}={}){
 const data=Object.entries({depth:`assets/art/${name}-depth.webp`,alt:light&&`assets/art/${light}.webp`,when,fx,line,move}).filter(([,v])=>v).map(([k,v])=>` data-${k}="${v}"`).join('');
 return `<div class="scene${cls?' '+cls:''}"${data}>${pic(name,{alt,lazy,sizes})}</div>`;
}
