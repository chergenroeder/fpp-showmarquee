{
const P=[
 ["show","Show name","Smith Family Lights","Your show’s name, your logo, or both, drawn as large as fits."],
 ["countdown","Countdown","8 Days to Christmas","Count down to Christmas, New Year’s Day, or any date you pick."],
 ["schedule","Show times","Show Times: Sunday to Thursday 5:30 to 10 PM, Friday and Saturday 5:30 to 11 PM","The whole week with a pointer to tonight, or just tonight’s hours."],
 ["showprep","Audio app QR code","QR code: scan to get the PulseMesh app before the show","Visitors scan to get PulseMesh or Tune2 before the show starts."],
 ["weather","Weather","31°F, snow, wind 6 mph NW","Live temperature, wind and sky from Open-Meteo or your own Tempest station."],
 ["social","Social handles","@SmithFamilyLights on Facebook, Instagram, TikTok and YouTube","Your handle under the logos for Facebook, Instagram, TikTok and YouTube."],
 ["message","Your messages","Merry Christmas! from the Smiths","Up to 10 of your own, with colors, holiday pictures and dates to show them."],
 ["timer","Final hours","08:14:32 to Christmas","On the last day, the countdown becomes a ticking clock."]];
const $=i=>document.getElementById(i);
const imgs={};
const load=n=>imgs[n]??=new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=`img/${n}.png`});
// Draws a 192x96 page as round LEDs, s pixels per LED
function led(c,img,s,k=.44){
  c.width=192*s;c.height=96*s;const g=c.getContext("2d");
  g.imageSmoothingEnabled=false;g.drawImage(img,0,0,c.width,c.height);
  const t=document.createElement("canvas");t.width=t.height=s;const d=t.getContext("2d");
  const dot=()=>{d.beginPath();d.arc(s/2,s/2,s*k,0,7);d.fill()};
  g.globalCompositeOperation="lighten";d.fillStyle="#1d1b22";dot();g.fillStyle=g.createPattern(t,"repeat");g.fillRect(0,0,c.width,c.height);
  g.globalCompositeOperation="destination-in";g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation="source-over";
}
let at=0,timer;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let playing=!still;
$("pick").innerHTML=P.map((p,i)=>`<button type="button" data-i="${i}" data-umami-event="Preview page" data-umami-event-page="${p[1]}">${p[1]}</button>`).join("")+`<button type="button" id="play"></button>`;
async function show(i){
  at=i;const img=await load(P[i][0]);if(at!==i)return;
  led($("led"),img,8);$("led").setAttribute("aria-label","Simulated LED sign: "+P[i][2]);
  document.querySelectorAll("[data-i]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.i==i));
}
function run(){clearInterval(timer);$("play").textContent=playing?"Pause":"Play";if(playing)timer=setInterval(()=>show((at+1)%P.length),5000)}
$("pick").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.id=="play")playing=!playing;else{playing=false;show(+b.dataset.i)}run()});
$("grid").innerHTML=P.map(p=>`<li><canvas role="img" aria-label="${p[2]}"></canvas><h3>${p[1]}</h3><p>${p[3]}</p></li>`).join("");
document.querySelectorAll("#grid canvas").forEach((c,i)=>load(P[i][0]).then(m=>led(c,m,5,.52)));
show(0);run();
const S=[["overview","Overview","Turn pages on or off and change their order from one list."],
 ["show","Show","Upload your logo, type your show’s name, or use both."],
 ["messages","Messages","Write your own messages, with fill-ins for days left, tonight’s hours, temperature and date."],
 ["countdown","Countdown","Count to Christmas, New Year’s Day or your own date."],
 ["schedule","Schedule","Pick your show nights and set weeknight and weekend hours."],
 ["showprep","Show prep","Choose PulseMesh or Tune2 and write the message beside the QR code."],
 ["social","Social","Switch on each site and type your handle."],
 ["weather","Weather","Use Open-Meteo or your own Tempest station, and choose what to show."],
 ["display","Display","Pick your matrix, then set the fonts, sizes and colors every page uses."]];
$("tabs").innerHTML=S.map((t,i)=>`<button type="button" data-t="${i}" data-umami-event="Settings tab" data-umami-event-tab="${t[1]}">${t[1]}</button>`).join("");
function tab(i){$("shot").src=`img/tab-${S[i][0]}.webp`;$("shot").alt=`The ${S[i][1]} tab of Show Marquee’s settings in FPP, with a live preview`;$("cap").textContent=S[i][2];document.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t==i))}
$("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b)tab(+b.dataset.t)});tab(0);
const A=$("addr"),C=$("copy");
C.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(A.textContent);C.textContent="Copied"}catch{getSelection().selectAllChildren(A);C.textContent="Selected"}setTimeout(()=>C.textContent="Copy",2000)});
let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;
$("flakes").innerHTML=Array.from({length:70},()=>`<circle cx="${rnd()*1440|0}" cy="${rnd()*430|0}" r="${(1+rnd()*2.4).toFixed(1)}"/>`).join("");
const col=["#ff3b4e","#3ddc6b","#ffd23f","#4aa8ff"];
const line=(x1,y1,x2,y2,n,k)=>Array.from({length:n},(_,i)=>`<circle cx="${x1+(x2-x1)*i/(n-1)}" cy="${y1+(y2-y1)*i/(n-1)+9}" r="5.5" fill="${col[(i+k)%4]}"/>`).join("");
$("bulbs").innerHTML=line(60,314,190,222,8,0)+line(190,222,320,314,8,3)+line(1080,316,1230,206,9,0)+line(1230,206,1380,316,9,2);
}
