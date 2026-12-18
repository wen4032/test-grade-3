!function(n,r){"object"==typeof module&&module.exports?module.exports=r():n.Projects=r()}("undefined"!=typeof self?self:this,function(){"use strict";
/* 体育中考评分 · 项目定义与评分标准（依据中教体通〔2026〕119号 附件3） */
var LIST=[{"id":"shotput","name":"投掷实心球","short":"实心球","kind":"measure","unit":"米","dir":"higher","digits":2,"step":0.01,"min":0,"max":30,"placeholder":"112","g":"both"},{"id":"pullup","name":"引体向上","short":"引体","kind":"count","unit":"个","dir":"higher","digits":0,"step":1,"min":0,"max":100,"placeholder":"60","g":"male"},{"id":"situp","name":"一分钟仰卧起坐","short":"仰卧起坐","kind":"count","unit":"个","dir":"higher","digits":0,"step":1,"min":0,"max":100,"placeholder":"60","g":"female"},{"id":"longjump","name":"立定跳远","short":"跳远","kind":"measure","unit":"厘米","dir":"higher","digits":0,"step":1,"min":0,"max":400,"placeholder":"200","g":"both"},{"id":"triplejump","name":"三级连续蛙跳","short":"三级蛙跳","kind":"measure","unit":"米","dir":"higher","digits":2,"step":0.01,"min":0,"max":30,"placeholder":"7","g":"both"},{"id":"rope","name":"一分钟跳绳","short":"跳绳","kind":"count","unit":"次","dir":"higher","digits":0,"step":1,"min":0,"max":300,"placeholder":"180","g":"both"},{"id":"sprint50","name":"50米跑","short":"50米","kind":"timed","unit":"秒","dir":"lower","digits":2,"placeholder":"8","g":"both"},{"id":"run200","name":"200米跑","short":"200米","kind":"timed","unit":"秒","dir":"lower","digits":2,"placeholder":"30","g":"both"},{"id":"basketball","name":"篮球","short":"篮球","kind":"timed","unit":"秒","dir":"lower","digits":1,"placeholder":"35","g":"both"},{"id":"volleyball","name":"排球","short":"排球","kind":"timed","unit":"秒","dir":"lower","digits":1,"placeholder":"40","g":"both"},{"id":"swim100","name":"100米游泳","short":"游泳","kind":"timed","unit":"","dir":"lower","digits":0,"clock":true,"placeholder":"150","g":"both"},{"id":"run1000","name":"1000米跑","short":"1000米","kind":"timed","unit":"","dir":"lower","digits":0,"clock":true,"placeholder":"230","g":"male"},{"id":"run800","name":"800米跑","short":"800米","kind":"timed","unit":"","dir":"lower","digits":0,"clock":true,"placeholder":"230","g":"female"}],GB={"run1000":{"男":[[120,205],[115,210],[110,215],[105,220],[100,225],[95,235],[90,242],[85,249],[80,255],[75,261],[70,266],[65,272],[60,277],[55,282],[50,287],[45,292],[40,296],[35,301],[30,305],[25,309],[20,312],[15,314],[10,316],[5,319],[0,322]]},"run800":{"女":[[120,190],[115,195],[110,200],[105,205],[100,210],[95,220],[90,226],[85,232],[80,237],[75,243],[70,249],[65,254],[60,260],[55,266],[50,271],[45,277],[40,281],[35,286],[30,290],[25,294],[20,297],[15,299],[10,301],[5,304],[0,340]]},"swim100":{"男":[[120,118],[115,131],[110,144],[105,157],[100,170],[95,175],[90,180],[85,185],[80,190],[75,198],[70,206],[65,214],[60,222],[55,230],[50,238],[45,246],[40,254],[35,262],[30,270],[25,278],[20,286],[15,294],[10,302],[5,310],[0,318]],"女":[[120,138],[115,151],[110,164],[105,177],[100,190],[95,195],[90,200],[85,205],[80,210],[75,218],[70,226],[65,234],[60,242],[55,250],[50,258],[45,266],[40,274],[35,282],[30,290],[25,298],[20,306],[15,314],[10,322],[5,330],[0,338]]},"pullup":{"男":[[120,17.0],[115,16.0],[110,15.0],[105,14.0],[100,13.0],[95,12.0],[90,11.0],[85,10.0],[80,9.0],[75,8.0],[70,7.0],[65,6.0],[60,5.0],[50,4.0],[40,3.0],[30,2.0],[20,1.0],[0,0.0]]},"situp":{"女":[[120,58.0],[115,56.0],[110,54.0],[105,52.0],[100,50.0],[95,45.0],[90,40.0],[85,38.0],[80,36.0],[75,34.0],[70,32.0],[65,30.0],[60,28.0],[55,26.0],[50,24.0],[45,22.0],[40,20.0],[35,18.0],[30,16.0],[25,14.0],[20,12.0],[15,10.0],[10,8.0],[5,6.0],[0,4.0]]},"shotput":{"男":[[120,13.4],[115,12.6],[110,11.8],[105,11.0],[100,10.2],[95,9.4],[90,9.2],[85,9.0],[80,8.8],[75,8.6],[70,8.4],[65,8.2],[60,8.0],[55,7.8],[50,7.6],[45,7.4],[40,7.2],[35,7.0],[30,6.8],[25,6.6],[20,6.4],[15,6.2],[10,6.0],[5,5.8],[0,5.6]],"女":[[120,10.4],[115,9.6],[110,8.8],[105,8.0],[100,7.2],[95,6.4],[90,6.25],[85,6.1],[80,5.95],[75,5.8],[70,5.65],[65,5.5],[60,5.35],[55,5.2],[50,5.05],[45,4.9],[40,4.75],[35,4.6],[30,4.45],[25,4.3],[20,4.15],[15,4.0],[10,3.85],[5,3.7],[0,3.55]]},"rope":{"男":[[120,222.0],[115,212.0],[110,202.0],[105,192.0],[100,182.0],[95,164.0],[90,156.0],[85,148.0],[80,140.0],[75,132.0],[70,124.0],[65,116.0],[60,108.0],[55,100.0],[50,92.0],[45,84.0],[40,76.0],[35,68.0],[30,60.0],[25,52.0],[20,44.0],[15,36.0],[10,28.0],[5,20.0],[0,12.0]],"女":[[120,222.0],[115,212.0],[110,202.0],[105,192.0],[100,182.0],[95,164.0],[90,156.0],[85,148.0],[80,140.0],[75,132.0],[70,124.0],[65,116.0],[60,108.0],[55,100.0],[50,92.0],[45,84.0],[40,76.0],[35,68.0],[30,60.0],[25,52.0],[20,44.0],[15,36.0],[10,28.0],[5,20.0],[0,12.0]]},"longjump":{"男":[[120,280.0],[115,275.0],[110,265.0],[105,255.0],[100,250.0],[95,245.0],[90,240.0],[85,233.0],[80,225.0],[75,221.0],[70,217.0],[65,213.0],[60,209.0],[55,205.0],[50,201.0],[45,197.0],[40,193.0],[35,189.0],[30,185.0],[25,180.0],[20,175.0],[15,170.0],[10,165.0],[5,160.0],[0,155.0]],"女":[[120,237.0],[115,227.0],[110,217.0],[105,207.0],[100,202.0],[95,196.0],[90,190.0],[85,183.0],[80,176.0],[75,173.0],[70,170.0],[65,167.0],[60,164.0],[55,161.0],[50,158.0],[45,155.0],[40,152.0],[35,149.0],[30,146.0],[25,141.0],[20,136.0],[15,131.0],[10,126.0],[5,121.0],[0,116.0]]},"triplejump":{"男":[[120,8.5],[115,8.2],[110,7.9],[105,7.6],[100,7.3],[95,7.0],[90,6.9],[85,6.8],[80,6.7],[75,6.6],[70,6.5],[65,6.4],[60,6.3],[55,6.2],[50,6.1],[45,6.0],[40,5.9],[35,5.8],[30,5.7],[25,5.6],[20,5.5],[15,5.4],[10,5.3],[5,5.2],[0,4.9]],"女":[[120,7.4],[115,7.1],[110,6.8],[105,6.5],[100,6.2],[95,5.9],[90,5.8],[85,5.7],[80,5.6],[75,5.5],[70,5.4],[65,5.3],[60,5.2],[55,5.1],[50,5.0],[45,4.9],[40,4.8],[35,4.7],[30,4.6],[25,4.5],[20,4.4],[15,4.3],[10,4.2],[5,4.1],[0,3.8]]},"run200":{"男":[[120,24.8],[115,25.6],[110,26.4],[105,27.2],[100,28.0],[95,28.6],[90,29.2],[85,29.8],[80,30.4],[75,31.0],[70,31.6],[65,32.2],[60,32.8],[55,33.4],[50,34.0],[45,34.6],[40,35.2],[35,35.8],[30,36.4],[25,37.0],[20,37.6],[15,38.2],[10,38.8],[5,39.4],[0,40.0]],"女":[[120,30.4],[115,31.2],[110,32.0],[105,32.8],[100,33.6],[95,34.2],[90,34.8],[85,35.4],[80,36.0],[75,36.6],[70,37.2],[65,37.8],[60,38.4],[55,39.0],[50,39.6],[45,40.2],[40,40.8],[35,41.4],[30,42.0],[25,42.6],[20,43.2],[15,43.8],[10,44.4],[5,45.0],[0,45.6]]},"sprint50":{"男":[[120,6.9],[115,7.0],[110,7.1],[105,7.2],[100,7.3],[95,7.4],[90,7.5],[85,7.6],[80,7.7],[75,8.2],[70,8.7],[65,9.2],[60,9.7],[55,9.8],[50,9.9],[45,10.0],[40,10.1],[35,10.2],[30,10.3],[25,10.4],[20,10.5],[15,10.6],[10,10.7],[5,11.0],[0,11.8]],"女":[[120,7.5],[115,7.6],[110,7.7],[105,7.8],[100,7.9],[95,8.0],[90,8.1],[85,8.4],[80,8.7],[75,9.2],[70,9.7],[65,10.2],[60,10.7],[55,10.8],[50,10.9],[45,11.0],[40,11.1],[35,11.2],[30,11.3],[25,11.4],[20,11.5],[15,11.6],[10,11.7],[5,11.8],[0,12.0]]},"basketball":{"男":[[100,28.0],[95,29.0],[90,30.5],[85,32.0],[80,33.5],[75,35.5],[70,37.5],[65,39.5],[60,41.5],[55,43.5],[50,45.5],[45,47.5],[40,49.5],[35,51.5],[30,53.5],[25,55.5],[20,57.5],[15,59.5],[10,61.5],[5,63.5],[0,65.5]],"女":[[100,31.5],[95,32.0],[90,33.5],[85,35.0],[80,36.5],[75,38.5],[70,40.5],[65,42.5],[60,44.5],[55,46.5],[50,48.5],[45,50.5],[40,52.5],[35,54.5],[30,56.5],[25,58.5],[20,60.5],[15,62.5],[10,64.5],[5,66.5],[0,68.5]]},"volleyball":{"男":[[100,28.0],[95,29.5],[90,31.0],[85,32.5],[80,34.0],[75,36.0],[70,38.0],[65,40.0],[60,42.0],[55,44.0],[50,46.0],[45,48.0],[40,50.0],[35,52.0],[30,54.0],[25,56.0],[20,58.0],[15,60.0],[10,62.0],[5,64.0],[0,66.0]],"女":[[100,31.5],[95,32.0],[90,33.5],[85,35.0],[80,36.5],[75,38.5],[70,40.5],[65,42.5],[60,44.5],[55,46.5],[50,48.5],[45,50.5],[40,52.5],[35,54.5],[30,56.5],[25,58.5],[20,60.5],[15,62.5],[10,64.5],[5,66.5],[0,68.5]]}};
var r={};LIST.forEach(function(x){r[x.id]=x});
var IDS=LIST.map(function(x){return x.id});
function get(t){return r[t]||LIST[0]}
function digitsOf(n){return get(n).digits||0}
function genderOf(n){return get(n).g||"both"}
function clockOf(n){return !!get(n).clock}
function isTimed(n){return "timed"===get(n).kind}
/* both=男女均可；male=仅男；female=仅女 */
function allowed(n,gender){var g=genderOf(n);return "both"===g||("男"===gender?"male"===g:"female"===g)}
function listFor(gender){return LIST.filter(function(x){return allowed(x.id,gender)})}
function fmt(n,val){
  var t=get(n);
  if(null==val||"number"!=typeof val||!isFinite(val))return"—";
  if(t.clock){var u=Math.round(val);return Math.floor(u/60)+"'"+(String(u%60).padStart(2,"0")+'"')}
  return Number(val).toFixed(digitsOf(n))
}
function fmtUnit(n,v){return null==v?"—":clockOf(n)?fmt(n,v):fmt(n,v)+(get(n).unit?" "+get(n).unit:"")}
function better(n,val,base){
  if(null==val||!isFinite(val))return!1;
  if(null==base||!isFinite(base))return!0;
  return "lower"===get(n).dir?val<base:val>base
}
function bestOf(n,records){
  var best=null;
  (records||[]).forEach(function(x){
    if(x&&!x.foul&&"number"==typeof x.v&&isFinite(x.v)&&(null==best||better(n,x.v,best)))best=x.v
  });return best
}
function lastOf(n,records){
  var a=records||[];for(var i=a.length-1;i>=0;i--){var x=a[i];if(x&&!x.foul&&"number"==typeof x.v&&isFinite(x.v))return x.v}return null
}
function rankRows(n,records){
  var lower="lower"===get(n).dir;
  var valid=(records||[]).filter(function(x){return x&&null!=x.v&&!x.foul&&isFinite(x.v)})
    .sort(function(a,b){return lower?a.v-b.v:b.v-a.v});
  var rank=0,prev=null;
  valid.forEach(function(x,i){if(null==prev||Math.abs(x.v-prev)>1e-9)rank=i+1;x.rank=rank;prev=x.v});
  (records||[]).forEach(function(x){valid.some(function(v){return v===x})||(x.rank=null)});
  return valid.concat((records||[]).filter(function(x){return null==x.v||x.foul||!isFinite(x.v)}))
}
function rankByGender(n,records){
  var out=[];["男","女"].forEach(function(g){
    var e=(records||[]).filter(function(x){return("女"===x.gender?"女":"男")===g});
    e.length&&(out=out.concat(rankRows(n,e)))
  });return out
}
/* 线性插值计分（文件注：评分标准以分段分值表示，实际评分按每一分值计算） */
function scoreOf(n,gender,val){
  if(null==val||"number"!=typeof val||!isFinite(val))return null;
  var arr=GB[n]&&GB[n]["女"===gender?"女":"男"];
  if(!arr||!arr.length)return null;
  var lower="lower"===get(n).dir;
  var top=arr[0],end=arr[arr.length-1];
  if(lower?val<=top[1]:val>=top[1])return{s:top[0]};            /* 优于满分档 */
  if(lower?val>end[1]:val<end[1])return{s:0};                    /* 差于0分档 */
  for(var i=0;i<arr.length-1;i++){
    var a=arr[i],b=arr[i+1];
    var inSeg=lower?(val>=a[1]&&val<=b[1]):(val<=a[1]&&val>=b[1]);
    if(inSeg){
      var ratio=(val-a[1])/(b[1]-a[1]);
      var sc=a[0]+(b[0]-a[0])*ratio;
      return{s:Math.round(sc*10)/10}
    }
  }
  return{s:0}
}
function scored(n,gender){var t=GB[n]&&GB[n]["女"===gender?"女":"男"];return !!(t&&t.length)}
/* 30分制等级线：27优秀 / 24良好 / 18及格 */
function levelOf(v){
  if(null==v||!isFinite(v))return null;
  return v>=27?"优秀":v>=24?"良好":v>=18?"及格":"不及格"
}
function gradeIndex(n){var x=parseInt(n,10);return 1===x||2===x||3===x?x:2}
function unitOf(n){return get(n).unit||""}
function kindLabel(n){var k=get(n).kind;return "timed"===k?"计时":"measure"===k?"测量":"计数"}
function weightOf(){return 0}
function totalOf(student,bestFn){
  var sum=0,cnt=0,gender="女"===student.gender?"女":"男";
  IDS.forEach(function(pid){
    if(!allowed(pid,gender))return;
    var val=bestFn?bestFn(pid):null;
    if(null==val)return;
    var sc=scoreOf(pid,gender,val);
    if(sc){sum+=sc.s;cnt++}
  });
  if(!cnt)return null;
  return{total:Math.min(30,sum/3*0.3),w:cnt,n:cnt,raw:sum}
}
function fullOf(n){var a=GB[n]&&(GB[n]["男"]||GB[n]["女"]);return a?a[0][0]:120}
return{LIST:LIST,IDS:IDS,get:get,has:function(n){return!!r[n]},isTimed:isTimed,
  digitsOf:digitsOf,unitOf:unitOf,kindLabel:kindLabel,genderOf:genderOf,
  allowed:allowed,listFor:listFor,clockOf:clockOf,
  fmt:fmt,fmtUnit:fmtUnit,better:better,bestOf:bestOf,lastOf:lastOf,
  rankRows:rankRows,rankByGender:rankByGender,scoreOf:scoreOf,scored:scored,
  levelOf:levelOf,gradeIndex:gradeIndex,weightOf:weightOf,totalOf:totalOf,
  fullOf:fullOf,GB:GB,GB_WEIGHT:{}}});
