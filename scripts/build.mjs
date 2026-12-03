import {cp,mkdir,rm,writeFile} from 'node:fs/promises';
const files=['index.html','style.css','game.js','music.js','effects.js','polish.js','modes.js','fusion.js','elemental.js','online.js','invites.js','extras.js','public-config.js','manifest.webmanifest','sw.js','assets','.nojekyll'];
await rm('www',{recursive:true,force:true});await mkdir('www/vendor',{recursive:true});for(const file of files)await cp(file,`www/${file}`,{recursive:true});await cp('node_modules/peerjs/dist/peerjs.min.js','www/vendor/peerjs.min.js');await cp('node_modules/peerjs/LICENSE','www/vendor/PeerJS-LICENSE.txt').catch(()=>{});

// Native sharing needs the deployed public URL, not the webview origin.
const repo=process.env.GITHUB_REPOSITORY||'';
const [owner,name]=repo.split('/');
const defaultURL=owner&&name?`https://${owner.toLowerCase()}.github.io/${name.toLowerCase()===owner.toLowerCase()+'.github.io'?'':name+'/'}`:'';
const publicURL=process.env.IMBUE_PUBLIC_URL||process.env.GEMFALL_PUBLIC_URL||defaultURL;
if(publicURL){const url=new URL(publicURL);if(url.protocol!=='https:')throw new Error('GEMFALL_PUBLIC_URL must use HTTPS');await writeFile('www/public-config.js',`window.GEMFALL_PUBLIC_URL = ${JSON.stringify(url.href)};\n`);}
