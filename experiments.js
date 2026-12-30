const T=require('./twin.js');
const stats=o=>{const v=[];for(let s=1;s<=200;s++)v.push(T.compare({...o,seed:s}).savePct);v.sort((a,b)=>a-b);
 return{median:+v[100].toFixed(1),p10:+v[20].toFixed(1),p90:+v[180].toFixed(1)}};
const out={nominal:stats({}),baseO2:{},flue:{},follow:{}};
[6,8.5,10].forEach(x=>out.baseO2[x]=stats({baseO2:x}));
[400,500,600].forEach(x=>out.flue[x]=stats({flue:x}));
[0.4,0.7,0.95].forEach(x=>out.follow[x]=stats({follow:x}));
const c=T.compare({seed:7});
out.seed7={baseO2:c.base.o2,twinO2:c.twin.o2,baseEff:c.base.eff,twinEff:c.twin.eff,baseSEC:c.base.sec,twinSEC:c.twin.sec,save:c.savePct,nudges:c.twin.nudges.length,followed:c.twin.nudges.filter(n=>n.followed).length,first:c.twin.nudges[0]};
out.annual=T.annual(out.nominal.median);
console.log(JSON.stringify(out,null,1))
