import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import "./card-stack-3d.css";

interface CardStack3DProps { className?: string; logoSrc?: string; name?: string; handle?: string; number?: string; }
const back = [{ id: "foret", label: "Atelier Forêt" }, { id: "obsidian", label: "Atelier Obsidian" }, { id: "champagne", label: "Atelier Champagne" }];

export const CardStack3D = ({ className = "", logoSrc, name = "Alexandra Reyes", handle = "@alexandra", number = "0042" }: CardStack3DProps) => {
  const root = useRef<HTMLDivElement>(null), scene = useRef<HTMLDivElement>(null), front = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current, sc = scene.current;
    if (!el || !sc || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const update = () => { raf = 0; const r = el.getBoundingClientRect(), vh = window.innerHeight; const enter = clamp((vh-r.top)/(vh*.7)); const leave = clamp((vh*.5-(r.top+r.height/2))/(vh*.9)); sc.style.setProperty("--spread", String(.32+.68*enter+.7*leave)); sc.style.setProperty("--sry", (leave*14)+"deg"); sc.style.setProperty("--srx", (leave*8-(1-enter)*10)+"deg"); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update(); window.addEventListener("scroll",onScroll,{passive:true}); window.addEventListener("resize",onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll",onScroll); window.removeEventListener("resize",onScroll); };
  }, []);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current || !scene.current) return;
    const r=root.current.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    scene.current.style.setProperty("--ry",(-18+x*14)+"deg"); scene.current.style.setProperty("--rx",(12-y*10)+"deg"); scene.current.style.setProperty("--rz",(2+x*2)+"deg");
    if(front.current){const f=front.current.getBoundingClientRect();front.current.style.setProperty("--mx",((e.clientX-f.left)/f.width*100)+"%");front.current.style.setProperty("--my",((e.clientY-f.top)/f.height*100)+"%");}
  };
  const onLeave=()=>{const s=scene.current;if(s){["--ry","--rx","--rz"].forEach(k=>s.style.removeProperty(k));}};
  return <div ref={root} className={`cs3d ${className}`} aria-hidden onPointerMove={onMove} onPointerLeave={onLeave}><div className="cs3d__sway"><div ref={scene} className="cs3d__scene">
    {back.map((c,i)=><div key={c.id} className={`cs3d__card cs3d__card--${c.id}`} style={{"--i":back.length-i} as CSSProperties}><div className="cs3d__row"><span className="cs3d__label">{c.label}</span><span className="cs3d__no">Nº {number}</span></div></div>)}
    <div ref={front} className="cs3d__card cs3d__card--ivoire" style={{"--i":0} as CSSProperties}><div className="cs3d__row"><span className="cs3d__label">Élanor Caelure</span>{logoSrc?<img src={logoSrc} alt="" className="cs3d__mark"/>:<span className="cs3d__glyph">C</span>}</div><div className="cs3d__rule"/><div className="cs3d__foot"><div><div className="cs3d__name">{name}</div><div className="cs3d__handle">{handle}</div></div><span className="cs3d__no">Nº {number}</span></div></div>
  </div></div></div>;
};
export default CardStack3D;
