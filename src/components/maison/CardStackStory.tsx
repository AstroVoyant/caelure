import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import "./card-stack-3d.css";
import "./card-stack-story.css";

interface Step { eyebrow: string; title: string; body: string }
interface CardStackStoryProps { steps?: Step[]; logoSrc?: string; number?: string; cta?: ReactNode; className?: string; }
const cards=[{id:"ivoire",title:"Ivoire",desc:"Editorial paper, restrained"},{id:"champagne",title:"Champagne",desc:"Warm gold, hushed light"},{id:"obsidian",title:"Obsidian",desc:"Black glass, platinum edge"},{id:"foret",title:"Forêt",desc:"Deep moss, old library"}];
const defaults:Step[]=[
{eyebrow:"01 — Choose",title:"Begin with a House theme.",body:"Nine considered themes — paper, stone, black glass, deep moss. Nothing loud, nothing novel."},
{eyebrow:"02 — Compose",title:"Compose, never assemble.",body:"Links, products and words arranged like a private commission, in a typeface you choose."},
{eyebrow:"03 — Share",title:"Share quietly.",body:"One discreet address. No counters, no contests — only the work, well presented."},
{eyebrow:"04 — Begin",title:"Your page, by invitation.",body:"Request membership and the House will be in touch."}];
const clamp=(v:number)=>Math.min(1,Math.max(0,v)), ease=(v:number)=>1-Math.pow(1-v,3), lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
export const CardStackStory=({steps=defaults,logoSrc,number="0042",cta,className=""}:CardStackStoryProps)=>{
 const section=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),scene=useRef<HTMLDivElement>(null),bar=useRef<HTMLElement>(null),cardEls=useRef<(HTMLDivElement|null)[]>([]),capEls=useRef<(HTMLDivElement|null)[]>([]);
 const [isStatic,setStatic]=useState(false),n=cards.length;
 useEffect(()=>{
  const sec=section.current,st=stage.current,sc=scene.current;if(!sec||!st||!sc)return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setStatic(true);return;}
  let target=0,cur=0,raf=0;
  const measure=()=>{const r=sec.getBoundingClientRect();target=clamp(-r.top/Math.max(r.height-window.innerHeight,1));};
  const render=()=>{raf=0;cur+=(target-cur)*.14;if(Math.abs(target-cur)<.0004)cur=target;const p=cur,open=ease(clamp(p/.1)),q=clamp((p-.1)/.9),pf=q*(n-1),W=st.clientWidth,u=W/460,cardH=(W*.86)/1.586,gap=lerp(8,58,open)*u;
   sc.style.setProperty("--rx",`${lerp(22,12,open)-q*2}deg`);sc.style.setProperty("--ry",`${lerp(-30,-18,open)+q*10}deg`);
   cardEls.current.forEach((el,k)=>{if(!el)return;const peel=k<n-1?clamp(pf-k):0,e=Math.max(0,k-pf),pe=ease(peel);el.style.transform=`translate3d(0,${-(e*gap)-pe*cardH*1.4}px,${-e*64}px) rotateX(${pe*26}deg)`;el.style.opacity=String(1-Math.pow(clamp(peel*1.25),1.4));});
   capEls.current.forEach((el,k)=>{if(!el)return;const a=clamp((.62-Math.abs(pf-k))/.42);el.style.opacity=a.toFixed(3);el.style.transform=`translate3d(0,${((k-pf)*30).toFixed(1)}px,0)`;el.style.pointerEvents=a>.6?"auto":"none";el.style.visibility=a<.01?"hidden":"visible";});
   if(bar.current)bar.current.style.transform=`scaleX(${p.toFixed(4)})`;if(cur!==target)raf=requestAnimationFrame(render);
  };
  const kick=()=>{const r=sec.getBoundingClientRect();if(r.bottom < -window.innerHeight||r.top>window.innerHeight*2)return;measure();if(!raf)raf=requestAnimationFrame(render);};
  measure();cur=target;render();window.addEventListener("scroll",kick,{passive:true});window.addEventListener("resize",kick);
  return()=>{cancelAnimationFrame(raf);window.removeEventListener("scroll",kick);window.removeEventListener("resize",kick);};
 },[n]);
 return <section ref={section} className={`cs3d-story ${isStatic?"is-static":""} ${className}`} style={{"--n":n} as CSSProperties}>
  <div className="cs3d-story__pin"><div className="cs3d-story__grid">
   <div className="cs3d-story__captions">{steps.slice(0,n).map((s,k)=><div key={s.title} ref={el=>{capEls.current[k]=el;}} className="cs3d-story__cap"><div className="cs3d-story__eyebrow">{s.eyebrow}</div><h2 className="cs3d-story__title">{s.title}</h2><p className="cs3d-story__body">{s.body}</p>{k===n-1&&cta&&<div className="cs3d-story__cta">{cta}</div>}</div>)}</div>
   <div ref={stage} className="cs3d cs3d-story__stage" aria-hidden><div className="cs3d__sway"><div ref={scene} className="cs3d__scene">{[...cards].reverse().map((c,ri)=>{const k=n-1-ri;return <div key={c.id} ref={el=>{cardEls.current[k]=el;}} className={`cs3d__card cs3d__card--${c.id}`} style={{"--i":k} as CSSProperties}><div className="cs3d__row"><span className="cs3d__label">Élanor Caelure</span>{logoSrc?<img src={logoSrc} alt="" className="cs3d__mark"/>:<span className="cs3d__glyph">C</span>}</div><div className="cs3d__rule"/><div className="cs3d__foot"><div><div className="cs3d__name">{c.title}</div><div className="cs3d__handle">{c.desc}</div></div><span className="cs3d__no">Nº {number}</span></div></div>;})}</div></div></div>
  </div><div className="cs3d-story__bar"><i ref={bar}/></div></div>
 </section>;
};
export default CardStackStory;
