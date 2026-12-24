import { useLayoutEffect } from "react";
import "./scroll-scrub.css";
const clamp=(v:number,a=0,b=1)=>Math.min(b,Math.max(a,v));
export function initScrollScrub():()=>void{
 if(typeof window==="undefined"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};
 const live=new Set<HTMLElement>(),seen=new WeakSet<HTMLElement>();let raf=0;
 const compute=(el:HTMLElement)=>{const r=el.getBoundingClientRect(),vh=window.innerHeight;el.style.setProperty("--sp",clamp((vh-r.top)/(vh*.62)).toFixed(4));el.style.setProperty("--sx",clamp((vh*.35-r.bottom)/(vh*.35)).toFixed(4));el.style.setProperty("--sc",clamp((r.top+r.height/2-vh/2)/(vh/2),-1.5,1.5).toFixed(4));};
 const io=new IntersectionObserver(entries=>{for(const e of entries){const el=e.target as HTMLElement;if(e.isIntersecting)live.add(el);else{live.delete(el);compute(el);}}},{rootMargin:"30% 0px 30% 0px"});
 const register=(el:HTMLElement)=>{if(seen.has(el))return;seen.add(el);if(el.classList.contains("sx-stagger"))Array.from(el.children).forEach((c,i)=>(c as HTMLElement).style.setProperty("--i",String(i)));compute(el);io.observe(el);};
 const scan=(root:ParentNode)=>{if(root instanceof HTMLElement&&root.hasAttribute("data-scrub"))register(root);root.querySelectorAll?.<HTMLElement>("[data-scrub]").forEach(register);};
 const update=()=>{raf=0;live.forEach(el=>{if(el.isConnected)compute(el);else live.delete(el);});};
 const onScroll=()=>{if(!raf)raf=requestAnimationFrame(update);};
 scan(document);const mo=new MutationObserver(muts=>muts.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===1&&scan(n as HTMLElement))));mo.observe(document.body,{childList:true,subtree:true});
 window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll);
 return()=>{cancelAnimationFrame(raf);io.disconnect();mo.disconnect();window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll);};
}
export const useScrollScrub=()=>{useLayoutEffect(()=>initScrollScrub(),[]);};
