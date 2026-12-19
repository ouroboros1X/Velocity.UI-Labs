"use client"
import {useState,useEffect,type ReactNode} from "react"
import {Button} from "../src/button.js"
import {RegistrationForm} from "./collections.js"
import {SignInCard} from "./workflows.js"
const grid="grid min-w-0 gap-3 rounded-xl border bg-background p-4 text-foreground [&_input]:min-w-0 [&_input]:rounded-md [&_input]:border [&_input]:p-2 [&_select]:rounded-md [&_select]:border [&_select]:p-2"
const row="flex flex-wrap items-center gap-2"
type Section={id:string;title:string;content:ReactNode}
type Task={id:string;label:string;done?:boolean}
type Person={name:string;role:string;detail:string}
function useFilter<T>(list:T[],text:(item:T)=>string,label="Search"){
 const [query,set]=useState("")
 return {matches:list.filter(item=>text(item).toLowerCase().includes(query.trim().toLowerCase())),field:<input type="search" aria-label={label} placeholder={label} value={query} onChange={e=>set(e.target.value)}/>}
}
function TaskRows({tasks,toggle}:{tasks:Task[];toggle:(id:string)=>void}){
 return <ul className="grid gap-2">{tasks.map(t=><li key={t.id}><label className={row}><input type="checkbox" checked={!!t.done} onChange={()=>toggle(t.id)}/>{t.label}</label></li>)}</ul>
}
function changeTask(tasks:Task[],id:string){return tasks.map(t=>t.id===id?{...t,done:!t.done}:t)}
export function ProjectDashboard({initialTasks,onChange}:{initialTasks:Task[];onChange?:(tasks:Task[])=>void}){
 const [tasks,set]=useState(initialTasks),[hide,filter]=useState(false)
 const done=tasks.filter(t=>t.done).length
 return <section className={grid}><h3>Project overview</h3><output>{done} of {tasks.length} complete</output><progress aria-label="Completion" value={done} max={tasks.length||1}/><label><input type="checkbox" checked={hide} onChange={()=>filter(!hide)}/> Hide completed</label><TaskRows tasks={tasks.filter(t=>!hide||!t.done)} toggle={id=>{const next=changeTask(tasks,id);set(next);onChange?.(next)}}/></section>
}
export function DailyAgenda({days,onAttendance}:{days:{date:string;sessions:Task[]}[];onAttendance?:(day:string,id:string,done:boolean)=>void}){
 const [schedule,set]=useState(days),[index,select]=useState(0)
 const day=schedule[index]
 return <section className={grid}><div className={row}>{schedule.map((d,i)=><Button variant="outline" key={d.date} aria-pressed={i===index} onClick={()=>select(i)}>{d.date}</Button>)}</div>{day&&<TaskRows tasks={day.sessions} toggle={id=>{const sessions=changeTask(day.sessions,id);set(schedule.map((d,i)=>i===index?{...d,sessions}:d));onAttendance?.(day.date,id,!!sessions.find(t=>t.id===id)?.done)}}/>}</section>
}
export function TeamDirectory({people}:{people:Person[]}){
 const {matches,field}=useFilter(people,p=>p.name+" "+p.role,"Find people or roles")
 return <section className={grid}>{field}{matches.map(p=><details key={p.name}><summary>{p.name} · {p.role}</summary>{p.detail}</details>)}<output>{matches.length} members</output></section>
}
export function MemberPermissions({initialMembers,roles,onChange}:{initialMembers:{email:string;role:string}[];roles:string[];onChange?:(members:{email:string;role:string}[])=>void}){
 const [members,set]=useState(initialMembers),[error,show]=useState("")
 function update(next:typeof members){set(next);onChange?.(next)}
 return <section className={grid}><form className={row} onSubmit={e=>{e.preventDefault();const email=String(new FormData(e.currentTarget).get("email")).trim().toLowerCase();if(members.some(m=>m.email.toLowerCase()===email))return show("Member already added");update([...members,{email,role:roles[0]}]);show("");e.currentTarget.reset()}}><input aria-label="Member email" type="email" name="email" required/><Button disabled={!roles.length}>Add member</Button></form>{error&&<p role="alert">{error}</p>}{members.map(user=><label key={user.email} className={row}>{user.email}<select value={user.role} onChange={e=>update(members.map(m=>m===user?{...m,role:e.target.value}:m))}>{roles.map(role=><option key={role}>{role}</option>)}</select></label>)}</section>
}
export function OpportunityList({initialDeals,stages,onStage}:{initialDeals:{id:string;account:string;details:string;stage:string}[];stages:string[];onStage?:(id:string,stage:string)=>void}){
 const [deals,set]=useState(initialDeals)
 const {matches,field}=useFilter(deals,d=>d.account+" "+d.stage,"Search deals")
 return <section className={grid}>{field}{matches.map(d=><details key={d.id}><summary>{d.account} · {d.stage}</summary><p>{d.details}</p><label>Stage <select value={d.stage} onChange={e=>{set(deals.map(x=>x.id===d.id?{...x,stage:e.target.value}:x));onStage?.(d.id,e.target.value)}}>{stages.map(s=><option key={s}>{s}</option>)}</select></label></details>)}</section>
}
export function AlertInbox({updates,onDigest}:{updates:{id:string;title:string}[];onDigest?:(enabled:boolean)=>void}){
 const [read,set]=useState<string[]>([]),[only,filter]=useState(false)
 return <section className={grid}><output>{updates.filter(u=>!read.includes(u.id)).length} unread</output><label><input type="checkbox" checked={only} onChange={()=>filter(!only)}/> Unread only</label>{updates.filter(u=>!only||!read.includes(u.id)).map(u=><div className={row} key={u.id}>{u.title}<Button variant="outline" onClick={()=>set(read.includes(u.id)?read.filter(id=>id!==u.id):[...read,u.id])}>{read.includes(u.id)?"Mark unread":"Mark read"}</Button></div>)}<label><input type="checkbox" onChange={e=>onDigest?.(e.target.checked)}/> Weekly digest</label></section>
}
export function LocalMailbox({messages,onSend}:{messages:{id:string;subject:string;body:string}[];onSend?:(to:string,body:string)=>void}){
 const [archived,set]=useState<string[]>([]),[archive,view]=useState(false),[sent,show]=useState(false)
 return <section className={grid}><Button variant="outline" onClick={()=>view(!archive)}>{archive?"Inbox":"Archived"}</Button>{messages.filter(m=>archived.includes(m.id)===archive).map(m=><details key={m.id}><summary>{m.subject}</summary><p>{m.body}</p><Button onClick={()=>set(archive?archived.filter(id=>id!==m.id):[...archived,m.id])}>{archive?"Restore":"Archive"}</Button></details>)}<form className="grid gap-2" onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);onSend?.(String(data.get("to")),String(data.get("body")));show(true);e.currentTarget.reset()}}><input aria-label="To" name="to" type="email" required/><textarea className="rounded-md border p-2" aria-label="Message" name="body" required/><Button>Submit message</Button>{sent&&<output>Message submitted</output>}</form></section>
}
export function ConversationPanel({threads,reply}:{threads:{name:string;messages:string[]}[];reply?:(message:string,recipient:string)=>string}){
 const [items,set]=useState(threads),[index,select]=useState(0)
 const active=items[index]
 return <section className={grid}><div className={row}>{items.map((item,i)=><Button variant="outline" key={item.name} aria-pressed={i===index} onClick={()=>select(i)}>{item.name}</Button>)}</div><ol role="log">{active?.messages.map((text,i)=><li className="break-words p-2 odd:bg-muted" key={i}>{text}</li>)}</ol><form key={index} className={row} onSubmit={e=>{e.preventDefault();const text=String(new FormData(e.currentTarget).get("message")).trim();if(!text||!active)return;const response=reply?.(text,active.name);set(items.map((item,i)=>i===index?{...item,messages:[...item.messages,text,...(response?[response]:[])]}:item));e.currentTarget.reset()}}><input name="message" required aria-label="Message"/><Button disabled={!active}>Send</Button></form></section>
}
export function WorkspaceMenu({workspaces,groups,onSwitch}:{workspaces:string[];groups:{title:string;links:{label:string;href:string}[]}[];onSwitch?:(workspace:string)=>void}){
 const [open,set]=useState(true),[query,search]=useState("")
 return <aside className={grid}><Button variant="outline" onClick={()=>set(!open)} aria-expanded={open}>Navigation</Button>{open&&<><select aria-label="Workspace" onChange={e=>onSwitch?.(e.target.value)}>{workspaces.map(w=><option key={w}>{w}</option>)}</select><input type="search" aria-label="Find links" value={query} onChange={e=>search(e.target.value)}/><nav>{groups.map(group=><details key={group.title} open><summary>{group.title}</summary>{group.links.filter(link=>link.label.toLowerCase().includes(query.toLowerCase())).map(link=><a className="block p-2 underline" key={link.href} href={link.href}>{link.label}</a>)}</details>)}</nav></>}</aside>
}
export function PromptPlayground({models,onRun}:{models:string[];onRun?:(request:{model:string;prompt:string;temperature:number})=>void}){
 const [request,set]=useState({model:models[0]??"",prompt:"",temperature:0.5})
 return <section className={grid}><select aria-label="Model" value={request.model} onChange={e=>set({...request,model:e.target.value})}>{models.map(m=><option key={m}>{m}</option>)}</select><textarea aria-label="Prompt" className="rounded-md border p-2" value={request.prompt} onChange={e=>set({...request,prompt:e.target.value})}/><label>Temperature <input type="range" min={0} max={2} step={0.1} value={request.temperature} onChange={e=>set({...request,temperature:+e.target.value})}/></label><pre className="whitespace-pre-wrap break-words">{JSON.stringify(request,null,2)}</pre>{onRun&&<Button disabled={!request.prompt.trim()} onClick={()=>onRun(request)}>Run</Button>}</section>
}
export function WorkspaceSetup({goals,onFinish}:{goals:string[];onFinish:(name:string,goal:string)=>void}){
 const [step,go]=useState(0),[name,set]=useState(""),[goal,pick]=useState(goals[0]??"")
 return <section className={grid}><progress aria-label="Setup" max={3} value={Math.min(step+1,3)}/>{step===0?<label>Workspace <input value={name} onChange={e=>set(e.target.value)}/></label>:step===1?<label>Goal <select value={goal} onChange={e=>pick(e.target.value)}>{goals.map(g=><option key={g}>{g}</option>)}</select></label>:step===2?<p>{name} · {goal}</p>:<output>Setup submitted</output>}{step<3&&<div className={row}><Button disabled={step===0} onClick={()=>go(step-1)}>Back</Button><Button disabled={!name.trim()||(step>0&&!goal)} onClick={()=>{if(step===2)onFinish(name.trim(),goal);go(step+1)}}>{step===2?"Finish":"Continue"}</Button></div>}</section>
}
export function AccountSettings({initialName,sessions,onSave}:{initialName:string;sessions:string[];onSave?:(name:string,alerts:boolean)=>void}){
 const [name,set]=useState(initialName),[alerts,toggle]=useState(true),[saved,mark]=useState(false)
 return <section className={grid}><label>Name <input value={name} onChange={e=>{set(e.target.value);mark(false)}}/></label><label><input type="checkbox" checked={alerts} onChange={()=>{toggle(!alerts);mark(false)}}/> Sign-in alerts</label><details><summary>Sessions</summary>{sessions.map(s=><p key={s}>{s}</p>)}</details><Button disabled={!name.trim()} onClick={()=>{onSave?.(name,alerts);mark(true)}}>Save changes</Button>{saved&&<output>Changes saved</output>}</section>
}
export function AuthenticationPanel({onCredentials,onRecovery,onVerify}:{onCredentials:(action:"login"|"register",email:string,password:string,name?:string)=>Promise<void>;onRecovery:(email:string)=>void;onVerify:(code:string)=>void}){
 const [mode,set]=useState("Sign in")
 return <section className={grid}><div className={row}>{["Sign in","Register","Recovery"].map(m=><Button key={m} variant="outline" aria-pressed={m===mode} onClick={()=>set(m)}>{m}</Button>)}</div>
 {mode==="Sign in"?<SignInCard title="Continue" onSubmit={async data=>{await onCredentials("login",data.email,data.password);set("Verify")}}/>:mode==="Register"?<RegistrationForm onRegister={async data=>{await onCredentials("register",data.email,data.password,data.name);set("Verify")}}/>:<form className={row} key={mode} onSubmit={e=>{e.preventDefault();const value=String(new FormData(e.currentTarget).get("value"));if(mode==="Recovery"){onRecovery(value);set("Verify")}else onVerify(value)}}><input aria-label={mode==="Recovery"?"Email":"Code"} name="value" type={mode==="Recovery"?"email":"text"} required/><Button>{mode==="Recovery"?"Request code":"Verify"}</Button></form>}</section>
}
export function AnnouncementBanner({messages,interval=5000}:{messages:string[];interval?:number}){
 const [index,go]=useState(0),[paused,set]=useState(false)
 useEffect(()=>{if(paused||messages.length<2||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const timer=setInterval(()=>go(i=>(i+1)%messages.length),Math.max(interval,1000));return()=>clearInterval(timer)},[paused,interval,messages.length])
 if(!messages.length)return null
 return <aside className={grid}><p>{messages[index%messages.length]}</p><div className={row}><Button onClick={()=>go((index+messages.length-1)%messages.length)}>Previous</Button><Button onClick={()=>set(!paused)}>{paused?"Resume":"Pause"}</Button><Button onClick={()=>go((index+1)%messages.length)}>Next</Button></div></aside>
}
export function BookingPicker({slots,onBook}:{slots:string[];onBook?:(value:string)=>void}){
 const [slot,set]=useState(""),[booked,confirm]=useState(false)
 return <section className={grid}>{!booked&&<div className={row}>{slots.map(s=><Button key={s} variant="outline" aria-pressed={slot===s} onClick={()=>set(s)}>{s}</Button>)}</div>}<output>{booked?"Reserved":"Selected"} {slot}</output><Button disabled={!slot} onClick={()=>{if(!booked)onBook?.(slot);confirm(!booked)}}>{booked?"Reschedule":"Book"}</Button></section>
}
export function CookiePreferences({categories,onSave}:{categories:string[];onSave:(allowed:string[])=>void}){
 const [saved,save]=useState<string[]>()
 return <form className={grid} onSubmit={e=>{e.preventDefault();const choices=new FormData(e.currentTarget).getAll("category").map(String);save(choices);onSave(choices)}}><strong>Optional storage</strong>{categories.map(item=><label key={item}><input name="category" type="checkbox" value={item}/> {item}</label>)}<Button>Save preferences</Button>{saved&&<output>{saved.join(", ")||"Essential only"}</output>}</form>
}
export function SearchableFAQ({items}:{items:Section[]}){
 const {matches,field}=useFilter(items,i=>i.title,"Search questions")
 return <section className={grid}>{field}{matches.map(item=><details key={item.id}><summary>{item.title}</summary>{item.content}</details>)}{!matches.length&&<output>No matching questions</output>}</section>
}
export function FeatureExplorer({features}:{features:Section[]}){
 const [active,set]=useState(0)
 return <section className={grid}><div className={row}>{features.map((feature,i)=><Button variant="outline" key={feature.id} aria-pressed={active===i} onClick={()=>set(i)}>{feature.title}</Button>)}</div><div aria-live="polite">{features[active]?.content}</div></section>
}
export function EarlyAccessHero({title,description,onJoin}:{title:string;description:string;onJoin:(email:string)=>void}){
 const [joined,set]=useState(false)
 return <section className={grid}><h2 className="text-3xl font-bold">{title}</h2><p>{description}</p>{joined?<output>Request submitted</output>:<form className={row} onSubmit={e=>{e.preventDefault();onJoin(String(new FormData(e.currentTarget).get("email")));set(true)}}><input aria-label="Email" name="email" required type="email"/><Button>Request access</Button></form>}</section>
}
