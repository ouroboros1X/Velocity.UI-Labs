"use client"

import * as React from "react"

export interface SpectralTilesHandle { replay: () => void }
export interface SpectralTilesProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string
  glowColor?: string
  backgroundColor?: string
  grid?: number
  gap?: number
  thickness?: number
  radius?: number
  bevel?: number
  density?: number
  scatter?: number
  heightVariance?: number
  angle?: number
  tilt?: number
  perspective?: number
  zoom?: number
  lights?: number
  lightIntensity?: number
  lightSize?: number
  edgeGlow?: number
  rim?: number
  frost?: number
  grain?: number
  fog?: number
  speed?: number
  interactive?: boolean
  lift?: number
  lean?: number
  ripple?: boolean
  intro?: boolean
  seed?: number
  paused?: boolean
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

const seeded=(x:number,y:number,seed:number)=>{const n=Math.sin((x+seed*13.7)*127.1+(y-seed*7.3)*311.7)*43758.5453;return n-Math.floor(n)}

/** A perspective field of frosted glass tiles with drifting light, pointer lift and click ripples. */
export const SpectralTiles=React.forwardRef<SpectralTilesHandle,SpectralTilesProps>(function SpectralTiles({
  color="#375a9c",glowColor="#e1ebfd",backgroundColor="#080a10",grid=16,gap=.06,thickness=.12,
  radius=.07,bevel=.025,density=.94,scatter=.9,heightVariance=.08,angle=45,tilt=44,perspective=24,
  zoom=1,lights=4,lightIntensity=1,lightSize=1,edgeGlow=1,rim=1,frost=.5,grain=.3,fog=.7,
  speed=1,interactive=true,lift=1,lean=1,ripple=true,intro=true,seed=7,width="100%",height=360,
  className,style,children,paused=false,onPointerMove,onPointerLeave,onClick:userOnClick,...props
}:SpectralTilesProps,ref){
  const root=React.useRef<HTMLDivElement>(null)
  const [introRun,setIntroRun]=React.useState(0)
  const motionFrame=React.useRef(0)
  const rippleTimer=React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useImperativeHandle(ref,()=>({replay:()=>setIntroRun(value=>value+1)}),[])
  const size=Math.max(6,Math.min(24,Math.round(grid)))
  const tiles=React.useMemo(()=>Array.from({length:size*size},(_,index)=>{const x=index%size,y=Math.floor(index/size),r=seeded(x,y,seed);return{x,y,r,index,visible:r<Math.max(0,Math.min(1,density)),rise:(seeded(x+7,y+3,seed)-.5)*Math.max(0,heightVariance)*64,scatterX:(seeded(x+2,y+5,seed)-.5)*Math.max(0,scatter)*size*.2,scatterY:(seeded(x+8,y+1,seed)-.5)*Math.max(0,scatter)*size*.2}}),[size,seed,density,heightVariance,scatter])
  const pointer=(event:React.PointerEvent<HTMLDivElement>)=>{
    onPointerMove?.(event)
    if(!interactive||event.pointerType==="touch"||!root.current)return
    const rect=root.current.getBoundingClientRect(),px=(event.clientX-rect.left)/rect.width,py=(event.clientY-rect.top)/rect.height
    root.current.style.setProperty("--pointer-x",String(px));root.current.style.setProperty("--pointer-y",String(py))
    cancelAnimationFrame(motionFrame.current)
    motionFrame.current=requestAnimationFrame(()=>{
      root.current?.querySelectorAll<HTMLElement>("[data-tile]").forEach(tile=>{
        const dx=px-Number(tile.dataset.x),dy=py-Number(tile.dataset.y),distance=Math.hypot(dx,dy),proximity=Math.max(0,1-distance*3.4)
        tile.style.setProperty("--near",String(proximity));tile.style.setProperty("--near-glow",`${Math.round(proximity*45)}%`);tile.style.setProperty("--tile-brightness",String(.72+proximity*.48));tile.style.setProperty("--tile-lift",`${proximity*Math.max(0,lift)*22}px`);tile.style.setProperty("--lean-x",`${-dy*lean*12*proximity}deg`);tile.style.setProperty("--lean-y",`${dx*lean*12*proximity}deg`);tile.style.setProperty("--light-x",`${Math.max(-100,Math.min(200,50+(px-Number(tile.dataset.x))*size*100))}%`);tile.style.setProperty("--light-y",`${Math.max(-100,Math.min(200,50+(py-Number(tile.dataset.y))*size*100))}%`)
      })
    })
  }
  const leave=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerLeave?.(event);cancelAnimationFrame(motionFrame.current);root.current?.querySelectorAll<HTMLElement>("[data-tile]").forEach(tile=>{tile.style.setProperty("--near","0");tile.style.setProperty("--near-glow","0%");tile.style.setProperty("--tile-brightness",".72");tile.style.setProperty("--tile-lift","0px");tile.style.setProperty("--lean-x","0deg");tile.style.setProperty("--lean-y","0deg")})}
  const click=(event:React.MouseEvent<HTMLDivElement>)=>{userOnClick?.(event);if(!ripple||!root.current)return;const rect=root.current.getBoundingClientRect(),px=(event.clientX-rect.left)/rect.width,py=(event.clientY-rect.top)/rect.height;const tileNodes=root.current.querySelectorAll<HTMLElement>("[data-tile]");tileNodes.forEach(tile=>{const distance=Math.hypot(px-Number(tile.dataset.x),py-Number(tile.dataset.y));tile.style.setProperty("--ripple-delay",`${distance*280}ms`);tile.classList.remove("is-rippling")});requestAnimationFrame(()=>tileNodes.forEach(tile=>tile.classList.add("is-rippling")));if(rippleTimer.current)clearTimeout(rippleTimer.current);rippleTimer.current=setTimeout(()=>tileNodes.forEach(tile=>tile.classList.remove("is-rippling")),900)}
  React.useEffect(()=>()=>{cancelAnimationFrame(motionFrame.current);if(rippleTimer.current)clearTimeout(rippleTimer.current)},[])
  const safeLights=Math.max(1,Math.min(4,Math.round(lights)))
  const lightNodes=Array.from({length:safeLights},(_,i)=><div key={i} className="velocity-spectral-tiles__light" style={{"--light-index":i,"--light-delay":`${-i*2.8}s`,"--light-color":i%2?color:glowColor,"--light-width":`${20*Math.max(.1,lightSize)}%`,"--light-left":`${15+i*21}%`,"--light-top":`${18+i*17}%`} as React.CSSProperties} aria-hidden="true" />)
  const rootStyle={position:"relative",display:"grid",placeItems:"center",width,height,minHeight:240,overflow:"hidden",isolation:"isolate",backgroundColor,"--tile-color":color,"--tile-glow":glowColor,"--tile-fog-color":backgroundColor,"--tile-gap":`${Math.max(0,Math.min(.25,gap))*50}%`,"--tile-thickness":`${Math.max(.01,thickness)*80}px`,"--tile-radius":`${Math.max(0,Math.min(.35,radius))*100}%`,"--tile-bevel":`${Math.max(0,Math.min(.2,bevel))*20}px`,"--tile-frost":`${Math.max(0,Math.min(1,frost))*5}px`,"--tile-ripple-lift":`${Math.max(0,lift)*16.5}px`,"--floor-perspective":`${Math.max(8,Math.min(80,perspective))*18}px`,"--light-intensity":String(Math.max(0,Math.min(1,lightIntensity))),"--light-size":String(Math.max(.1,lightSize)),"--edge-glow":`${Math.max(0,edgeGlow)*10}px`,"--tile-rim-strength":`${Math.max(0,Math.min(1,rim))*24}%`,"--frost":String(Math.max(0,Math.min(1,frost))),"--light-blur":`${24+(1-Math.max(0,Math.min(1,frost)))*22}px`,"--grain":String(Math.max(0,Math.min(1,grain))),"--grain-opacity":String(Math.max(0,Math.min(1,grain))*.09),"--fog":String(Math.max(0,Math.min(1,fog))),"--light-duration":`${11/Math.max(.08,speed)}s`,...style} as React.CSSProperties
  return <div ref={root} className={["velocity-spectral-tiles",paused?"is-paused":"",intro?"has-intro":"",className].filter(Boolean).join(" ")} onPointerMove={pointer} onPointerLeave={leave} style={rootStyle} {...props} onClick={click}>
    <div className="velocity-spectral-tiles__lights" aria-hidden="true">{lightNodes}</div>
    <div className="velocity-spectral-tiles__fog" aria-hidden="true" />
    <div key={introRun} className="velocity-spectral-tiles__floor" style={{gridTemplateColumns:`repeat(${size},minmax(0,1fr))`,gridTemplateRows:`repeat(${size},minmax(0,1fr))`}} aria-hidden="true">
      {tiles.map(tile=><div key={`${seed}-${tile.index}`} data-tile="" data-x={((tile.x+.5)/size).toFixed(4)} data-y={((tile.y+.5)/size).toFixed(4)} className={`velocity-spectral-tiles__tile ${tile.visible?"":"is-empty"}`} style={{"--tile-rise":`${tile.rise}px`,"--scatter-x":`${tile.scatterX}px`,"--scatter-y":`${tile.scatterY}px`,"--intro-delay":`${(size-tile.y)*.018+tile.x*.001}s`,"--ripple-delay":`${Math.hypot(tile.x/size-.5,tile.y/size-.5)*.35}s`} as React.CSSProperties} />)}
    </div>
    <div className="velocity-spectral-tiles__content">{children}</div>
    <style>{`
      .velocity-spectral-tiles{--pointer-x:.5;--pointer-y:.5;--light-intensity:1;--light-size:1;--edge-glow:1;--rim:1;--frost:.5;--grain:.3;--fog:.7;--speed:1;touch-action:pan-y;cursor:${interactive?"crosshair":"default"}}
      .velocity-spectral-tiles__lights{position:absolute;inset:-20%;overflow:hidden;filter:blur(var(--light-blur));pointer-events:none}
      .velocity-spectral-tiles__light{position:absolute;left:var(--light-left);top:var(--light-top);width:var(--light-width);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,var(--light-color),color-mix(in srgb,var(--light-color) 35%,transparent) 35%,transparent 72%);opacity:var(--light-intensity);animation:velocity-spectral-drift var(--light-duration) ease-in-out var(--light-delay) infinite alternate}
      .velocity-spectral-tiles__floor{position:relative;z-index:1;display:grid;width:min(94%,760px);aspect-ratio:1;transform-style:preserve-3d;gap:0;filter:drop-shadow(0 18px 42px rgba(0,0,0,.35));pointer-events:none}
      .velocity-spectral-tiles__tile{position:relative;min-width:0;min-height:0;margin:var(--tile-gap);border:1px solid color-mix(in srgb,var(--tile-glow) var(--tile-rim-strength),transparent);border-radius:var(--tile-radius);background:linear-gradient(145deg,color-mix(in srgb,var(--tile-color) 80%,white 20%),color-mix(in srgb,var(--tile-color) 78%,black 22%) 58%,color-mix(in srgb,var(--tile-glow) 20%,var(--tile-color)));box-shadow:inset 0 1px var(--tile-bevel) rgba(255,255,255,.7),inset 0 -2px 5px rgba(0,0,0,.32),0 0 var(--edge-glow) color-mix(in srgb,var(--tile-glow) var(--near-glow,0%),transparent),0 4px 0 rgba(0,0,0,.32);backdrop-filter:blur(var(--tile-frost));transform:translate3d(var(--scatter-x),var(--scatter-y),calc(var(--tile-thickness) + var(--tile-rise) + var(--tile-lift,0px))) rotateX(var(--lean-x,0deg)) rotateY(var(--lean-y,0deg));transition:transform .22s cubic-bezier(.2,.75,.2,1),box-shadow .25s,filter .25s;filter:brightness(var(--tile-brightness,.72));overflow:hidden}
      .velocity-spectral-tiles__tile::before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(ellipse at var(--light-x,50%) var(--light-y,50%),color-mix(in srgb,var(--tile-glow) 58%,transparent),transparent 68%);opacity:var(--near,0);mix-blend-mode:screen;pointer-events:none}
      .velocity-spectral-tiles__tile::after{content:"";position:absolute;inset:0;border-radius:inherit;background-image:radial-gradient(rgba(255,255,255,.45) .5px,transparent .8px);background-size:5px 5px;opacity:var(--grain-opacity);mix-blend-mode:overlay;pointer-events:none}
      .velocity-spectral-tiles__tile.is-empty{visibility:hidden;box-shadow:none;border:0;background:transparent}
      .velocity-spectral-tiles.has-intro .velocity-spectral-tiles__tile:not(.is-empty){animation:velocity-spectral-tile-rise .75s cubic-bezier(.18,.8,.25,1) both;animation-delay:var(--intro-delay)}
      .velocity-spectral-tiles__fog{position:absolute;inset:12%;z-index:2;pointer-events:none;background:radial-gradient(ellipse,transparent 25%,color-mix(in srgb,var(--tile-fog-color) 90%,transparent) 100%);opacity:var(--fog)}
      .velocity-spectral-tiles__content{position:absolute;inset:0;z-index:3;display:grid;place-items:center;pointer-events:none}.velocity-spectral-tiles__content>*{pointer-events:auto}
      .velocity-spectral-tiles.is-paused .velocity-spectral-tiles__light,.velocity-spectral-tiles.is-paused .velocity-spectral-tiles__tile{animation-play-state:paused!important}
      .velocity-spectral-tiles__tile.is-rippling:not(.is-empty){animation:velocity-spectral-ripple .7s ease-out both;animation-delay:var(--ripple-delay)}
      @keyframes velocity-spectral-drift{0%{transform:translate(-10%,-12%) scale(.76)}100%{transform:translate(25%,18%) scale(1.2)}}
      @keyframes velocity-spectral-tile-rise{from{opacity:0;transform:translate3d(var(--scatter-x),var(--scatter-y),-120px) scale(.72)}to{opacity:1}}
      @keyframes velocity-spectral-ripple{0%{filter:brightness(.75);transform:translate3d(var(--scatter-x),var(--scatter-y),var(--tile-thickness))}38%{filter:brightness(1.7);transform:translate3d(var(--scatter-x),var(--scatter-y),calc(var(--tile-thickness) + var(--tile-ripple-lift)))}100%{filter:brightness(.8);transform:translate3d(var(--scatter-x),var(--scatter-y),var(--tile-thickness))}}
      .velocity-spectral-tiles.has-intro .velocity-spectral-tiles__tile:not(.is-empty){animation:velocity-spectral-tile-rise .75s cubic-bezier(.18,.8,.25,1) both;animation-delay:var(--intro-delay)}
      .velocity-spectral-tiles.has-intro .velocity-spectral-tiles__tile.is-rippling:not(.is-empty){animation-name:velocity-spectral-ripple;animation-delay:var(--ripple-delay)}
      @media(max-width:600px){.velocity-spectral-tiles__floor{width:98%}.velocity-spectral-tiles__content h2{font-size:clamp(1.4rem,6vw,2rem)}}
      @media(prefers-reduced-motion:reduce){.velocity-spectral-tiles__light,.velocity-spectral-tiles__tile,.velocity-spectral-tiles__floor{animation:none!important;transition:none!important}}
    `}</style>
  </div>
})
