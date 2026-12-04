'use strict';
// One deterministic hybrid per resolution, at most six additional occupied cells.
// All ten pairs have a name. Pure computation also runs inside rival move evaluation.
const FUSIONS={
 '0:3':['Plasma Storm','cross','Fire + Lightning','Electric plasma sweeps rows and columns through the cores.'],
 '1:2':['Overgrowth','roots','Water + Nature','Roots grow downward and outward from the cores.'],
 '0:1':['Steam Burst','radius','Fire + Water','A cloud of steam bursts into nearby tiles.'],
 '3:4':['Astral Tempest','high','Lightning + Arcane','A celestial storm strikes the highest occupied tiles.'],
 '0:2':['Wildfire','row','Fire + Nature','Flames spread along the cores’ rows and adjoining rows.'],
 '1:4':['Abyssal Vortex','column','Water + Arcane','A whirlpool pulls gems from the cores’ columns.'],
 '0:4':['Solar Rift','radius','Fire + Arcane','A burning rift consumes nearby gems.'],
 '1:3':['Thunder Tide','row','Water + Lightning','A charged wave sweeps across the field.'],
 '2:3':['Verdant Volt','cross','Nature + Lightning','Charged branches strike across rows and columns.'],
 '2:4':['Spirit Bloom','roots','Nature + Arcane','Spirit roots consume nearby gems.']
};
function planFusion(b,out){
 const cores=[...out].filter(i=>isRune(b.cells[i])).sort((a,d)=>a-d), colors=[...new Set(cores.map(i=>gemColor(b.cells[i])))].sort((a,d)=>a-d);
 if(colors.length<2)return null;
 const pair=colors.slice(0,2), key=pair.join(':'), [name,shape]=FUSIONS[key], origins=pair.map(c=>coord(b,cores.find(i=>gemColor(b.cells[i])===c)));
 const extra=[];
 for(let i=0;i<b.cells.length;i++){
  if(b.cells[i]<0||out.has(i))continue;
  const p=coord(b,i);let dist=Math.min(...origins.map(q=>Math.abs(q.x-p.x)+Math.abs(q.y-p.y)));
  const eligible=origins.some(q=>{let dx=Math.abs(q.x-p.x),dy=Math.abs(q.y-p.y);switch(shape){case 'cross':return dx===0||dy===0;case 'roots':return dx<=2&&p.y<=q.y&&dy<=2;case 'radius':return dx+dy<=3;case 'row':return dy<=1;case 'column':return dx===0;case 'high':return p.y>=Math.max(0,height(b,p.x,0)-2);}});
  if(eligible)extra.push({i,rank:shape==='high'?-p.y:dist});
 }
 extra.sort((a,d)=>a.rank-d.rank||a.i-d.i);
 return {key,name,shape,colors:pair,origins,extra:extra.slice(0,6).map(p=>p.i)};
}
function drawFusion(ctx,b,pos,s){let f=b.hybridFx;if(!f||f.life<=0||reduced)return;const u=clamp(1-f.life/f.max,0,1),a=Math.sin(Math.PI*u),[c,d]=f.colors.map(i=>COLORS[i][0]),ps=f.origins.map(pos);ctx.save();ctx.beginPath();ctx.rect(riseGeo.x,riseGeo.oy-b.H*s,b.W*s,b.H*s);ctx.clip();ctx.globalCompositeOperation='screen';let g=ctx.createLinearGradient(ps[0].x,ps[0].y,ps[1].x,ps[1].y);g.addColorStop(0,c);g.addColorStop(.5,'#fff9df');g.addColorStop(1,d);ctx.strokeStyle=g;ctx.shadowColor=d;ctx.shadowBlur=10;ctx.globalAlpha=a*.8;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(ps[0].x,ps[0].y);ctx.quadraticCurveTo((ps[0].x+ps[1].x)/2+Math.sin(u*8)*s,(ps[0].y+ps[1].y)/2-s,ps[1].x,ps[1].y);ctx.stroke();for(let [j,target] of f.targets.entries()){let p=pos(target),q=ps[j%2];ctx.globalAlpha=a*.55;ctx.strokeStyle=j%2?c:d;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.quadraticCurveTo(p.x,q.y-s*.6,p.x,p.y);ctx.stroke();ctx.globalAlpha=a*.75;ctx.beginPath();ctx.arc(p.x,p.y,s*(.2+u*.45),0,Math.PI*2);ctx.stroke()}for(let j=0;j<2;j++){ctx.strokeStyle=j?d:c;ctx.globalAlpha=a*.65;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(ps[j].x,ps[j].y,s*(.25+u*1.9),0,Math.PI*2);ctx.stroke()}ctx.restore()}
$('fusionGuide').onclick=()=>modal('Fusion Codex','ELEMENTAL FUSION',`<p>Start a clear with a straight line of three or more matching gems. Clear two differently colored Elemental Cores in one resolution to unleash a Fusion Break. Core effects can set each other off. One hybrid per resolution clears up to six extra occupied tiles; when more than two elements activate, the first two in color order are used (fire, water, nature, lightning, arcane).</p><div class="fusion-codex">${Object.values(FUSIONS).map(([name,shape,pair,desc])=>`<article><strong>${name}</strong><small>${pair}</small><p>${desc}</p></article>`).join('')}</div>`,[['READY',closeModal,true]]);
