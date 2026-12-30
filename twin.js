// ThermaTwin software twin: furnace-oil fired furnace. All inputs are SIMULATED.
const CFG={kWhPerL:10.5,oilRs:50,efOil:0.279,efGrid:0.71,tAmb:32,area:20,inputKW:406,
 other:12,target:2.7,perNotch:2.9,baseSEC:650,tpd:10,days:300};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function stackLoss(tf,o2,ta=CFG.tAmb){return (tf-ta)*(0.68/(21-o2)+0.007)}           // Siegert, fuel oil
function wallLoss(ts,kw=CFG.inputKW){const d=ts-CFG.tAmb,c=12*CFG.area*d,
 r=0.9*5.67e-8*CFG.area*((ts+273)**4-(CFG.tAmb+273)**4);return (c+r)/1000/kw*100}
function unburnt(o2){return o2<2?(2-o2)*4:0.5}
function efficiency(tf,o2,ts){return 100-stackLoss(tf,o2)-wallLoss(ts)-unburnt(o2)-CFG.other}
// One 8-hour shift, 1-minute steps. useTwin=false is the baseline on identical noise.
function shift({seed=1,useTwin=true,baseO2=8.5,flue=500,follow=0.7,minutes=480}={}){
 const n=rng(seed),a=rng(seed+999),rows=[],nudges=[];let off=0,pending=null,last=-99;
 const refEff=efficiency(flue,baseO2,90);
 for(let m=0;m<minutes;m++){
  const wander=0.8*Math.sin(m/47)+(n()-0.5)*0.7;
  if(m>0&&m%120===0)off*=0.35;                       // burner drifts back after charging
  if(pending&&m>=pending.at){off-=pending.n*CFG.perNotch;pending=null}
  const o2=Math.max(1.5,Math.min(12,baseO2+wander+off)),tf=flue+(n()-0.5)*16,ts=90+(n()-0.5)*4;
  const eff=efficiency(tf,o2,ts),sec=CFG.baseSEC*refEff/eff;
  rows.push({m,o2,tf,ts,eff,sec,stack:stackLoss(tf,o2),wall:wallLoss(ts)});
  if(useTwin&&!pending&&m-last>=20&&m>=5){
   const avg=rows.slice(-5).reduce((s,r)=>s+r.o2,0)/5,k=Math.round((avg-CFG.target)/CFG.perNotch);
   if(k>=1){const ok=a()<follow;nudges.push({m,o2:avg,n:k,followed:ok});last=m;
    if(ok)pending={at:m+3,n:k}}
  }
 }
 const mean=k=>rows.reduce((s,r)=>s+r[k],0)/rows.length;
 return{rows,nudges,sec:mean('sec'),o2:mean('o2'),eff:mean('eff')};
}
function compare(o={}){const b=shift({...o,useTwin:false}),t=shift({...o,useTwin:true});
 return{base:b,twin:t,savePct:(1-t.sec/b.sec)*100}}
function annual(savePct){const kWh=CFG.baseSEC*savePct/100*CFG.tpd*CFG.days,L=kWh/CFG.kWhPerL;
 return{MWh:kWh/1000,litres:L,rupees:L*CFG.oilRs,tCO2:kWh*CFG.efOil/1000}}
// Refractory: least-squares trend of the last 14 daily shell readings, projected to a limit
function refractory(series,limit=200){const y=series.slice(-14),N=y.length,xm=(N-1)/2,
 ym=y.reduce((a,b)=>a+b)/N;let u=0,v=0;y.forEach((q,i)=>{u+=(i-xm)*(q-ym);v+=(i-xm)**2});
 const slope=u/v,now=ym+slope*xm,days=slope>0.05?(limit-now)/slope:Infinity;return{slope,now,days,alert:days<30}}
if(typeof module!=='undefined')module.exports={CFG,shift,compare,annual,refractory,efficiency,stackLoss,wallLoss};
