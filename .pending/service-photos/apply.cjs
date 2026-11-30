// Place downloaded Shutterstock photos into service-page slots (hero 1600x900, others 1400 square).
const sharp=require('/Users/beast/osd/node_modules/sharp');const fs=require('fs');const S=__dirname+'/';
const rows=JSON.parse(fs.readFileSync(S+'svcslots.json','utf8'));
const picks=Object.fromEntries(fs.readFileSync(S+'svcpicks.txt','utf8').trim().split('\n').map(l=>{const [i,id]=l.split(' ');return [+i,id]}));
(async()=>{const done=[];for(let i=0;i<rows.length;i++){const [p,k]=rows[i];const src=process.env.HOME+'/Downloads/shutterstock_'+picks[i]+'.jpg';if(!fs.existsSync(src))continue;
 const out='/Users/beast/osd/public'+p;const hero=k==='hero';
 await sharp(src).resize(hero?1600:1400,hero?900:1400,{fit:'cover',position:sharp.strategy.attention}).webp({quality:80}).toFile(out+'.tmp');fs.renameSync(out+'.tmp',out);done.push(i);}
fs.writeFileSync(S+'applied.json',JSON.stringify(done));console.log('applied',done.length);})();
