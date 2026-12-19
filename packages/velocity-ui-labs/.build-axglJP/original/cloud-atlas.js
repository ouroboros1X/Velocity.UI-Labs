"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
const vertex = `attribute vec2 position; varying vec2 uv;
void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
// Original layered value-noise field. Directional density differences light the cloud edges.
const fragment = `precision mediump float;
varying vec2 uv;
uniform vec2 size, displacement, pointer;
uniform vec3 lightColor, shadeColor;
uniform float time, seed, bankHeight, coverage, density, cloudScale, towers, opacity, wind, billow, top, influence, radius;
float hash(vec2 p){return fract(sin(dot(p,vec2(91.7,243.3))+seed*13.1)*14373.7);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<5;i++){v+=a*noise(p);p=mat2(.8,.6,-.6,.8)*p*2.03+vec2(8.1,3.7);a*=.49;}return v;}
float field(vec2 q){
 float y=mix(q.y,1.-q.y,top);
 float aspect=size.x/max(1.,size.y);
 vec2 p=vec2(q.x*aspect,y)*3.5/max(.2,cloudScale);
 p.x+=time*wind*.07;
 p+=vec2(sin(time*.13*billow+p.y),cos(time*.11*billow+p.x))*.19;
 float skyline=.55+(noise(vec2(p.x*.7,seed+2.))-.5)*clamp(towers,0.,3.)*.7;
 float bank=clamp(bankHeight,.02,1.)*skyline;
 float cloud=fbm(p+vec2(fbm(p*.7+time*.025*billow),0.));
 float edge=(bank-y)*3.5;
 return cloud+edge+(clamp(coverage,0.,1.)-.5)*.65;
}
void main(){
 vec2 q=uv;
 float d=distance(vec2((q.x-pointer.x)*size.x/size.y,q.y-pointer.y),vec2(0.));
 q-=displacement*exp(-d*d/max(.0001,radius*radius))*influence;
 float f=field(q);
 float alpha=smoothstep(.35,.73,f)*clamp(density*1.8,0.,1.8);
 float edge=field(q+vec2(-.018,.025))-f;
 float lit=clamp(.45+edge*7.+(1.-alpha)*.45,0.,1.);
 vec3 cloud=mix(shadeColor,lightColor,lit);
 gl_FragColor=vec4(cloud,clamp(alpha*opacity,0.,1.));
}`;
/** Interactive, shaded procedural cloud bank. Keeps CloudField's original public name. */
export function CloudField({ color, colors, backgroundColor = "var(--cloud-sky, transparent)", anchor = "bottom", height = .9, coverage = .45, density = .55, scale = 1, towers = 1, opacity = .7, wind = 0, billow = 1, speed = 1, resolution = .36, interactive = true, cursorStrength = 1, cursorRadius = .16, seed = 0, paused = false, className, style, children, onPointerMove, onPointerLeave, ...rest }) {
    const canvas = React.useRef(null);
    const root = React.useRef(null);
    const clock = React.useRef(0);
    const pointer = React.useRef({ x: .5, y: .5, dx: 0, dy: 0, active: false });
    const repaint = React.useRef(null);
    const [generation, setGeneration] = React.useState(0);
    const [available, setAvailable] = React.useState(true);
    const light = colors?.[0] ?? color;
    const shade = colors?.[1];
    React.useEffect(() => {
        const el = canvas.current, host = root.current;
        if (!el || !host)
            return;
        const gl = el.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false });
        if (!gl) {
            setAvailable(false);
            return;
        }
        const shaders = [];
        const compile = (kind, source) => {
            const shader = gl.createShader(kind);
            if (!shader)
                throw new Error("Could not allocate cloud shader");
            shaders.push(shader);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
                throw new Error("Cloud shader compilation failed");
            return shader;
        };
        let program = null, buffer = null;
        try {
            program = gl.createProgram();
            if (!program)
                throw new Error("Could not allocate cloud program");
            gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
            gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
            gl.linkProgram(program);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS))
                throw new Error("Cloud program linking failed");
            gl.useProgram(program);
            buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
            const position = gl.getAttribLocation(program, "position");
            gl.enableVertexAttribArray(position);
            gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
        }
        catch {
            shaders.forEach(s => gl.deleteShader(s));
            if (program)
                gl.deleteProgram(program);
            if (buffer)
                gl.deleteBuffer(buffer);
            setAvailable(false);
            return;
        }
        setAvailable(true);
        const location = Object.fromEntries(["size", "displacement", "pointer", "lightColor", "shadeColor", "time", "seed", "bankHeight", "coverage", "density", "cloudScale", "towers", "opacity", "wind", "billow", "top", "influence", "radius"].map(name => [name, gl.getUniformLocation(program, name)]));
        const one = (key, value) => gl.uniform1f(location[key], Number.isFinite(value) ? value : 0);
        const colorCanvas = document.createElement("canvas");
        colorCanvas.width = colorCanvas.height = 1;
        const context = colorCanvas.getContext("2d", { willReadFrequently: true });
        const rgb = (value) => {
            context.clearRect(0, 0, 1, 1);
            context.fillStyle = "#ffffff";
            context.fillStyle = value;
            context.fillRect(0, 0, 1, 1);
            const data = context.getImageData(0, 0, 1, 1).data;
            return [data[0] / 255, data[1] / 255, data[2] / 255];
        };
        const theme = () => {
            const css = getComputedStyle(host);
            gl.uniform3f(location.lightColor, ...rgb(light ?? (css.getPropertyValue("--cloud-light").trim() || "#d7ebff")));
            gl.uniform3f(location.shadeColor, ...rgb(shade ?? (css.getPropertyValue("--cloud-shade").trim() || "#687d9e")));
        };
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0, last = 0, visible = true, lost = false;
        const draw = () => {
            if (lost)
                return;
            const p = pointer.current;
            gl.uniform2f(location.pointer, p.x, p.y);
            gl.uniform2f(location.displacement, p.dx, p.dy);
            one("time", clock.current);
            one("seed", seed);
            one("bankHeight", height);
            one("coverage", coverage);
            one("density", density);
            one("cloudScale", scale);
            one("towers", towers);
            one("opacity", opacity);
            one("wind", wind);
            one("billow", billow);
            one("top", anchor === "top" ? 1 : 0);
            one("influence", interactive && !motion.matches ? cursorStrength : 0);
            one("radius", Math.max(.01, cursorRadius));
            gl.drawArrays(gl.TRIANGLES, 0, 6);
        };
        const tick = (now) => {
            frame = 0;
            const dt = last ? Math.min(.05, (now - last) / 1000) : 0;
            last = now;
            if (!paused && !motion.matches)
                clock.current += dt * speed;
            if (!paused && !motion.matches) {
                pointer.current.dx *= Math.exp(-dt * 3.5);
                pointer.current.dy *= Math.exp(-dt * 3.5);
            }
            draw();
            if (visible && !lost && !paused && !motion.matches && (speed !== 0 || Math.abs(pointer.current.dx) + Math.abs(pointer.current.dy) > .0001))
                frame = requestAnimationFrame(tick);
        };
        const refresh = () => { cancelAnimationFrame(frame); frame = 0; last = 0; if (visible && !lost)
            tick(performance.now()); };
        repaint.current = refresh;
        const resize = () => {
            const bounds = host.getBoundingClientRect(), ratio = Math.min(2, devicePixelRatio || 1) * Math.max(.1, Math.min(1, resolution));
            el.width = Math.max(1, Math.round(bounds.width * ratio));
            el.height = Math.max(1, Math.round(bounds.height * ratio));
            gl.viewport(0, 0, el.width, el.height);
            gl.uniform2f(location.size, Math.max(1, bounds.width), Math.max(1, bounds.height));
            refresh();
        };
        const onTheme = () => { theme(); refresh(); };
        const ro = new ResizeObserver(resize), io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
        const mo = new MutationObserver(onTheme);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
        mo.observe(host, { attributes: true, attributeFilter: ["class", "style"] });
        const contextLost = (e) => { e.preventDefault(); lost = true; cancelAnimationFrame(frame); setAvailable(false); };
        const contextRestored = () => setGeneration(n => n + 1);
        el.addEventListener("webglcontextlost", contextLost);
        el.addEventListener("webglcontextrestored", contextRestored);
        motion.addEventListener("change", refresh);
        theme();
        resize();
        ro.observe(host);
        io.observe(host);
        return () => { cancelAnimationFrame(frame); repaint.current = null; ro.disconnect(); io.disconnect(); mo.disconnect(); motion.removeEventListener("change", refresh); el.removeEventListener("webglcontextlost", contextLost); el.removeEventListener("webglcontextrestored", contextRestored); shaders.forEach(s => gl.deleteShader(s)); gl.deleteProgram(program); gl.deleteBuffer(buffer); };
    }, [generation, light, shade, anchor, height, coverage, density, scale, towers, opacity, wind, billow, speed, resolution, interactive, cursorStrength, cursorRadius, seed, paused]);
    const move = (e) => {
        onPointerMove?.(e);
        if (e.defaultPrevented || e.pointerType === "touch" || !interactive)
            return;
        const rect = e.currentTarget.getBoundingClientRect(), x = (e.clientX - rect.left) / Math.max(1, rect.width), y = 1 - (e.clientY - rect.top) / Math.max(1, rect.height), p = pointer.current;
        if (p.active) {
            p.dx = Math.max(-.25, Math.min(.25, p.dx + (x - p.x) * .7));
            p.dy = Math.max(-.25, Math.min(.25, p.dy + (y - p.y) * .7));
        }
        p.x = x;
        p.y = y;
        p.active = true;
        repaint.current?.();
    };
    return _jsxs("div", { ...rest, ref: root, className: className, onPointerMove: move, onPointerLeave: e => { onPointerLeave?.(e); pointer.current.active = false; }, style: { position: "relative", isolation: "isolate", overflow: "hidden", minHeight: 208, background: backgroundColor, ...style }, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true", style: { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", display: available ? "block" : "none" } }), !available && _jsx("div", { "aria-hidden": "true", style: { position: "absolute", inset: 0, background: "radial-gradient(ellipse at bottom, var(--cloud-shade, #687d9e), transparent 70%)" } }), _jsx("div", { style: { position: "relative", zIndex: 1, minHeight: "inherit", display: "grid", placeItems: "center" }, children: children })] });
}
