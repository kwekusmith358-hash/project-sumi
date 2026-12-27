function timeline(S){
 const ease=t=>t*t*(3-2*t)
 // Durations in seconds. The tucked hand passes below the jaw during extension.
 const keys=[
 [0,0],[.36,0],[.63,1],[.77,1],[.90,2],[1.04,2],[1.28,0],[1.51,0],
 [1.82,3],[2.07,3],[2.23,4],[2.48,4],[2.73,3],[3.06,0],[3.33,0],[3.69,5],[3.97,5],[4.48,0],[4.88,0]]
 function at(time){
  time=(time%4.88+4.88)%4.88
  let i=1;while(keys[i][0]<time)i++
  const [a,m]=keys[i-1],[b,n]=keys[i],t=(time-a)/(b-a)
  let q=S.blend(S.poses[m],S.poses[n],ease(t))
  if(n===3&&m===0||n===0&&m===3)q[9]-=90*Math.sin(Math.PI*t)
  if(n===4||m===4)q[11]-=Math.sin(t*Math.PI)*54
  if((m===3&&n===4)||(n===3&&m===4)){
   // Keep the fist clear of the shoulder on the chamber-to-kick transition.
   const u=ease(t),a=S.rig(S.poses[m]).L,b=S.rig(S.poses[n]).L,o=S.rig(q).L[0]
   const dir=v=>Math.atan2(v[2][1]-v[0][1],v[2][0]-v[0][0]),dist=v=>Math.hypot(v[2][1]-v[0][1],v[2][0]-v[0][0])
   let d=dir(a),step=dir(b)-d
   if(step>Math.PI)step-=2*Math.PI
   if(step< -Math.PI)step+=2*Math.PI
   let l=dist(a)*(1-u)+dist(b)*u
   q[6]=o[0]+l*Math.cos(d+step*u);q[7]=o[1]+l*Math.sin(d+step*u)
  }
  q[13]+=.058*Math.sin(2*Math.PI*time/4.88*3)
  return q
 }
 return at
}
if(typeof module!=='undefined')module.exports=timeline
