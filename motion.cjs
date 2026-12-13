const P=require('./motion.js'),assert=require('node:assert/strict')
const close=(x,y)=>assert(Math.abs(x-y)<1e-9,x+' vs '+y)
for(let k=0;k<4;k++){
 let lo=Infinity,hi=-Infinity
 for(let j=0;j<1440;j++){
  const o=P.linkage(Math.PI*j/720,k)
  close(Math.hypot(o.x,o.y),P.radius)
  close(Math.hypot(o.x,o.slider-o.y),P.rods)
  close(o.midpoint[0]-Math.sin(o.tilt)*P.rods/2,0)
  close(o.midpoint[1]+Math.cos(o.tilt)*P.rods/2,o.slider)
  lo=Math.min(lo,o.slider);hi=Math.max(hi,o.slider)
 }
 close(hi-lo,1.905)
}
function run(hz){
 let s={phase:0,angularSpeed:0}
 for(let target of [1,.45,.8,0])for(let j=0;j<5*hz;j++)P.advance(s,target,1/hz)
 return s
}
for(let fps of [8,12,30,60,120]){
 close(run(fps).phase,run(24).phase)
 close(run(fps).angularSpeed,run(24).angularSpeed)
}
close(P.boilers.diameter,4.8006)
console.log('PASS 5760 poses, constant rod length, 1.905 m stroke, 6 time steps')
