// Source dimensions in inches from British Wreck Commissioner's report, 1912,
// Description of the ship, Machinery. https://www.gutenberg.org/files/39415/39415-h/39415-h.htm
// Spacing, rod length, throw sequence, angular speed and surface colours remain design estimates.
const powerPlant=(()=>{
 const inch=.0254,stroke=75*inch,radius=stroke*.5
 const boilers={diameter:189*inch,doubleLength:240*inch,singleLength:141*inch,
  eachRoom:[5,5,5,5,5,4],doubleCount:24,singleCount:5}
 const bores=[54,84,97,97].map(x=>x*inch)
 const spacing=[-4.52,-1.84,1.19,4.48]
 const rods=3.98
 const phases=[0,Math.PI,Math.PI/2,3*Math.PI/2]
 function linkage(shaftAngle,index){
  if(!Number.isFinite(shaftAngle)||!Number.isInteger(index)||index<0||index>3)throw RangeError('bad throw')
  const q=shaftAngle+phases[index]
  const x=radius*Math.sin(q),y=radius*Math.cos(q)
  const rise=Math.sqrt(rods*rods-x*x)
  return {x,y,slider:y+rise,midpoint:[x/2,y+rise*.5],tilt:Math.atan2(x,rise)}
 }
 function advance(state,throttle,dt){
  if(!(dt>=0&&Number.isFinite(dt)&&Number.isFinite(throttle)))throw RangeError('invalid engine tick')
  const target=2*Math.PI*.76*Math.max(0,Math.min(1,throttle))
  const coast=2.18,relax=-Math.expm1(-dt/coast)
  state.phase=(state.phase+target*dt+(state.angularSpeed-target)*coast*relax)%(Math.PI*2)
  state.angularSpeed+=(target-state.angularSpeed)*relax
  return state
 }
 return {stroke,radius,bores,spacing,rods,boilers,linkage,advance}
})()
if(typeof module!=='undefined')module.exports=powerPlant
