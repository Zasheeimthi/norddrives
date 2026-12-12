import {mkdir,readdir,access} from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// Input is a directory of approved stills or extracted frames in playback order.
const [source,name] = process.argv.slice(2);
if(!source || !name || !/^[a-z0-9-]+$/.test(name))
  throw Error('Usage: npm run media -- <source-directory> <new-sequence-name>');
const files = (await readdir(source)).filter(f=>/\.(png|jpe?g|webp|avif)$/i.test(f))
  .sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
if(!files.length) throw Error('No supported frames');
const root = path.join('public','sequences',name);
await access('public/sequences');
await mkdir(root); // Refuse to overwrite previous exports.
for(const [variant,width] of [['desktop',1920],['mobile',960]]) {
  const folder = path.join(root,variant);
  await mkdir(folder);
  for(const [i,file] of files.entries()) {
    await sharp(path.join(source,file)).rotate().resize({width,withoutEnlargement:true})
      .webp({quality:84}).toFile(path.join(folder,String(i).padStart(5,'0')+'.webp'));
  }
}
console.log({directory:'/sequences/'+name+'/desktop',mobileDirectory:'/sequences/'+name+'/mobile',count:files.length});
