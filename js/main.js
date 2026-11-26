gsap.registerPlugin(ScrollTrigger);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(pointer:fine)").matches;
const grad=["#1B2B6B,#0A0E1A","#5A3A0E,#0A0E1A","#0C4A3C,#0A0E1A","#4B2380,#0A0E1A"];

// render content
$("#name").innerHTML=[...D.name].map(c=>`<span><i>${c}</i></span>`).join("");
$("#role").textContent=D.role;$("#sub").textContent=D.sub;
const tw=D.skills.map(s=>`<span>${s[0]}</span>`).join("");$("#mq").innerHTML=tw.repeat(4);
$("#about-t").innerHTML=D.about.split(" ").map(w=>`<span>${w}</span> `).join("");
$("#tiles").innerHTML=D.skills.map(s=>`<div class="tile"><b>${s[0]}</b><p>${s[1]}</p></div>`).join("");
$("#cards").innerHTML=D.projects.map(p=>`<article class="card" style="--c:${p[4]}"><h3>${p[0]}</h3><p>${p[1]}</p><div class="tags">${p[2].map(t=>`<span>${t}</span>`).join("")}</div><a href="${p[3]}" target="_blank" rel="noopener">View source</a></article>`).join("");
$("#track").innerHTML=D.trips.map((t,i)=>`<div class="stop" style="background:radial-gradient(120% 90% at 20% 0%,${grad[i%4].split(",")[0]},${grad[i%4].split(",")[1]})"><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join("");
$("#mail").href="mailto:"+D.email;
const IC={instagram:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',linkedin:'<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>',github:'<svg viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.921.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'};
$("#soc").innerHTML=D.socials.map(s=>`<a class="sl" href="${s[1]}" target="_blank" rel="noopener" aria-label="${s[0]}">${IC[s[2]]}<span>${s[0]}</span></a>`).join("");

// smooth scroll
const lenis=new Lenis({lerp:.1});lenis.on("scroll",ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const t=$(a.getAttribute("href"));if(t){e.preventDefault();lenis.scrollTo(t)}}));

// dock active state (mobile app-style nav)
$$("[data-s]").forEach(s=>ScrollTrigger.create({trigger:s,start:"top 55%",end:"bottom 55%",onToggle:x=>{if(x.isActive)$$(".dock a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+(s.id||"top")))}}));

// intro
const letters=$$("#name i"),n={v:0};
if(reduce){$("#load").remove()}else{
  gsap.set(letters,{yPercent:115,rotate:6,opacity:0});
  gsap.timeline()
    .to(n,{v:100,duration:1.1,ease:"power2.inOut",onUpdate:()=>$("#pct").textContent=Math.round(n.v)})
    .to("#load",{yPercent:-100,duration:.9,ease:"expo.inOut"})
    .to(letters,{yPercent:0,rotate:0,opacity:1,duration:1.1,stagger:.06,ease:"expo.out"},"-=.45")
    .from([".status",".role",".sub",".cta",".nav",".marq"],{y:28,opacity:0,stagger:.1,duration:.8,ease:"power3.out"},"-=.8")
    .add(()=>$("#load")?.remove());
}

if(!reduce){
gsap.to(".bar",{scaleX:1,ease:"none",scrollTrigger:{scrub:.2,start:0,end:"max"}});
gsap.to(".hero-in",{yPercent:-12,opacity:.2,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
gsap.to("#about-t span",{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:"#about-t",start:"top 80%",end:"bottom 45%",scrub:true}});
gsap.utils.toArray("h2").forEach(h=>gsap.from(h,{y:50,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:h,start:"top 88%"}}));
gsap.from(".tile",{y:60,opacity:0,stagger:.08,duration:.8,ease:"power3.out",scrollTrigger:{trigger:"#tiles",start:"top 82%"}});
$$(".card").forEach((c,i,all)=>{if(i<all.length-1)gsap.to(c,{scale:.93,opacity:.5,ease:"none",scrollTrigger:{trigger:all[i+1],start:"top 80%",end:"top 13%",scrub:true}})});
const tr=$("#track");
gsap.to(tr,{x:()=>-(tr.scrollWidth-innerWidth),ease:"none",scrollTrigger:{trigger:"#travel",pin:true,scrub:.6,end:()=>"+="+(tr.scrollWidth-innerWidth),invalidateOnRefresh:true}});
$$(".stop h3").forEach(h=>gsap.fromTo(h,{xPercent:25},{xPercent:-8,ease:"none",scrollTrigger:{trigger:"#travel",scrub:true,start:"top top",end:()=>"+="+(tr.scrollWidth-innerWidth)}}));
ScrollTrigger.create({onUpdate:s=>gsap.to("#mq",{skewX:gsap.utils.clamp(-10,10,s.getVelocity()/-300),duration:.3,overwrite:true})});
gsap.from(".sl",{y:40,opacity:0,stagger:.1,duration:.7,ease:"power3.out",scrollTrigger:{trigger:"#soc",start:"top 92%"}});
gsap.from(".pass>*",{y:50,opacity:0,stagger:.12,duration:.9,ease:"power3.out",scrollTrigger:{trigger:".pass",start:"top 80%"}});

if(fine){
  const cx=gsap.quickTo(".cur","x",{duration:.2}),cy=gsap.quickTo(".cur","y",{duration:.2});
  addEventListener("mousemove",e=>{gsap.set(".cur",{opacity:1});cx(e.clientX);cy(e.clientY)});
  $$("a,button").forEach(el=>{el.addEventListener("mouseenter",()=>gsap.to(".cur",{scale:3.5,duration:.25}));el.addEventListener("mouseleave",()=>gsap.to(".cur",{scale:1,duration:.25}))});
  $$(".mag").forEach(el=>{const x=gsap.quickTo(el,"x",{duration:.4,ease:"power3"}),y=gsap.quickTo(el,"y",{duration:.4,ease:"power3"});
    el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.3);y((e.clientY-r.top-r.height/2)*.3)});
    el.addEventListener("mouseleave",()=>{x(0);y(0)})});
  $$(".tile,.card").forEach(el=>el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();el.style.setProperty("--mx",e.clientX-r.left+"px");el.style.setProperty("--my",e.clientY-r.top+"px")}));
}

// hero particles
const cv=$("#cv"),ctx=cv.getContext("2d");let W,H,P=[],m={x:-999,y:-999},on=true;
const fit=()=>{const r=Math.min(devicePixelRatio,2);W=cv.width=cv.clientWidth*r;H=cv.height=cv.clientHeight*r;
  P=Array.from({length:Math.min(60,innerWidth/16|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5*r,vy:(Math.random()-.5)*.5*r}))};
fit();addEventListener("resize",fit);
addEventListener("mousemove",e=>{const b=cv.getBoundingClientRect(),r=W/b.width;m.x=(e.clientX-b.left)*r;m.y=(e.clientY-b.top)*r});
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
(function draw(){requestAnimationFrame(draw);if(!on)return;ctx.clearRect(0,0,W,H);const L=130*(W/cv.clientWidth);
  for(const a of P){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
    const dx=a.x-m.x,dy=a.y-m.y,d=Math.hypot(dx,dy);if(d<L){a.x+=dx/d*2;a.y+=dy/d*2}
    ctx.fillStyle="rgba(232,236,250,.7)";ctx.beginPath();ctx.arc(a.x,a.y,2,0,7);ctx.fill();
    for(const b of P){const q=Math.hypot(a.x-b.x,a.y-b.y);if(q<L){ctx.strokeStyle=`rgba(91,124,255,${.6*(1-q/L)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}}})();
}

// backchodi corner
let j=-1;const jk=$("#joke");
const next=()=>{let k;do{k=Math.random()*D.jokes.length|0}while(k===j&&D.jokes.length>1);j=k;jk.textContent=D.jokes[k];if(!reduce)gsap.fromTo(jk,{y:30,opacity:0},{y:0,opacity:1,duration:.5,ease:"power3.out"})};
$("#more").addEventListener("click",next);next();
addEventListener("load",()=>ScrollTrigger.refresh());
