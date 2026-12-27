const S=require('./ink.js')(require('./person.json')),motion=require('./motion.js')(S),assert=require('node:assert/strict')
let n=0,max=0,travel=0,last={}
for(let q of [...S.poses,...Array.from({length:489},(_,i)=>motion(i/100))]){
 let r=S.rig(q)
 for(let [k,index] of [['L',0],['R',0],['left',2],['right',2]]){
  let [p,j,e]=r[k]
  const d=(A,B)=>Math.hypot(A[0]-B[0],A[1]-B[1])
  for(let delta of [d(p,j)-S.lengths[index],d(j,e)-S.lengths[index+1]]){
   max=Math.max(max,Math.abs(delta));assert.ok(Math.abs(delta)<1e-6)
  }
  if(n>7)travel=Math.max(travel,d(j,last[k]))
  last[k]=j
 }
 n++
}
console.log({poses:n,lengths:S.lengths,maximumLinkError:max,maxJointStepAt100Hz:travel})
for(let [indices,limbs] of [[[0,1,2],['left','right']],[[3,4],['left']]]){
 for(let limb of limbs){
  const pts=indices.map(i=>S.rig(S.poses[i])[limb][2]);console.log(limb,pts)
  for(let [x,y] of pts)assert.ok(Math.hypot(x-pts[0][0],y-pts[0][1])<.001)
 }
}
