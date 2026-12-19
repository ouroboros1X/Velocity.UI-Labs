"use client"
import {useState} from "react"
import {Button} from "../src/button.js"
const box="grid min-w-0 gap-3 rounded-lg border bg-background p-4 text-foreground [&_select]:rounded-md [&_select]:border [&_select]:p-2 [&_input]:min-w-0 [&_input]:rounded-md [&_input]:border [&_input]:p-2"
const row="flex items-center gap-2 flex-wrap"
type Product={id:string;name:string;price:number;category:string}
type Line={name:string;price:number;quantity:number}
type Plan={name:string;monthly:number;annual:number;features:string[]}
const total=(items:Line[])=>items.reduce((sum,item)=>sum+item.price*item.quantity,0)
function Quantity({value,change,label}:{value:number;change:(n:number)=>void;label:string}){
 return <div className={row}><Button variant="outline" aria-label={"Decrease "+label} disabled={value<=1} onClick={()=>change(value-1)}>−</Button><span>{value}</span><Button variant="outline" aria-label={"Increase "+label} onClick={()=>change(value+1)}>+</Button></div>
}
export function ProductBrowser({products,onAdd}:{products:Product[];onAdd?:(product:Product)=>void}){
 const [category,set]=useState(""),[price,filter]=useState(""),[cart,add]=useState<Product[]>([])
 return <section className={box}><div className={row}><select aria-label="Category" onChange={e=>set(e.target.value)}><option value="">All categories</option>{[...new Set(products.map(p=>p.category))].map(c=><option key={c}>{c}</option>)}</select><input type="number" min="0" placeholder="Maximum price" aria-label="Maximum price" value={price} onChange={e=>filter(e.target.value)}/></div>
 {products.filter(p=>(!category||p.category===category)&&(!price||p.price<=+price)).map(p=><div key={p.id} className={row}>{p.name} · {p.price.toFixed(2)}<Button onClick={()=>{add([...cart,p]);onAdd?.(p)}}>Add {p.name}</Button></div>)}<output>{cart.length} items · {cart.reduce((t,p)=>t+p.price,0).toFixed(2)}</output></section>
}
export function ProductConfigurator({name,finishes,sizes,price,onAdd}:{name:string;finishes:string[];sizes:string[];price:number;onAdd:(finish:string,size:string,quantity:number)=>void}){
 const [finish,set]=useState(finishes[0]),[size,pick]=useState(sizes[0]),[count,change]=useState(1)
 return <section className={box}><strong>{name}</strong><select aria-label="Finish" onChange={e=>set(e.target.value)}>{finishes.map(f=><option key={f}>{f}</option>)}</select><select aria-label="Size" onChange={e=>pick(e.target.value)}>{sizes.map(s=><option key={s}>{s}</option>)}</select><Quantity value={count} change={change} label={name}/><Button disabled={!finish||!size} onClick={()=>onAdd(finish,size,count)}>Add · {(count*price).toFixed(2)}</Button></section>
}
function CartRows({items,onChange}:{items:Line[];onChange:(items:Line[])=>void}){
 return <>{items.map((line,i)=><div className={row} key={i}>{line.name}<Quantity value={line.quantity} label={line.name} change={quantity=>onChange(items.map((item,n)=>n===i?{...item,quantity}:item))}/>{(line.price*line.quantity).toFixed(2)}</div>)}</>
}
export function CheckoutSummary({initialItems,deliveryFee,onCheckout}:{initialItems:Line[];deliveryFee:number;onCheckout:(items:Line[],delivery:boolean)=>void}){
 const [items,set]=useState(initialItems),[delivery,toggle]=useState(false)
 return <section className={box}><CartRows items={items} onChange={set}/><label><input type="checkbox" checked={delivery} onChange={()=>toggle(!delivery)}/> Delivery · {deliveryFee.toFixed(2)}</label><output>Total {(total(items)+(delivery?deliveryFee:0)).toFixed(2)}</output><Button disabled={!items.length} onClick={()=>onCheckout(items,delivery)}>Checkout</Button></section>
}
export function OrderHistory({initialItems}:{initialItems:Line[]}){
 const [items,set]=useState(initialItems),[history,add]=useState<Line[][]>([])
 return <section className={box}><CartRows items={items} onChange={set}/><Button disabled={!items.length} onClick={()=>add([items,...history])}>Save order</Button>{history.map((order,i)=><details key={history.length-i}><summary>Order {history.length-i} · {total(order).toFixed(2)}</summary>{order.map(item=><p key={item.name}>{item.quantity} × {item.name}</p>)}</details>)}</section>
}
export function PlanComparison({plans,onSelect}:{plans:Plan[];onSelect?:(name:string,annual:boolean)=>void}){
 const [annual,set]=useState(false)
 return <section className={box}><label><input type="checkbox" checked={annual} onChange={()=>set(!annual)}/> Annual pricing</label><div className="grid gap-3 sm:grid-cols-2">{plans.map(p=><article key={p.name} className={box}><h3>{p.name}</h3><strong>{annual?p.annual:p.monthly} / {annual?"year":"month"}</strong><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul>{onSelect&&<Button onClick={()=>onSelect(p.name,annual)}>Choose {p.name}</Button>}</article>)}</div></section>
}
export function BillingPanel({plans,methods,history,onConfirm}:{plans:{name:string;cost:number}[];methods:string[];history:string[];onConfirm:(plan:string,method:string)=>void}){
 const [index,set]=useState(0),[method,choose]=useState(methods[0])
 const plan=plans[index]
 return <section className={box}><select aria-label="Plan" onChange={e=>set(+e.target.value)}>{plans.map((p,i)=><option value={i} key={p.name}>{p.name}</option>)}</select><select aria-label="Payment method" onChange={e=>choose(e.target.value)}>{methods.map(m=><option key={m}>{m}</option>)}</select><output>Next bill {plan?.cost.toFixed(2)}</output><Button disabled={!plan||!method} onClick={()=>onConfirm(plan.name,method)}>Confirm plan</Button><details><summary>Billing history</summary>{history.map(h=><p key={h}>{h}</p>)}</details></section>
}
export function TransactionSummary({entries}:{entries:{name:string;category:string;amount:number}[]}){
 const [filter,set]=useState("")
 const categories=[...new Set(entries.map(e=>e.category))]
 const shown=entries.filter(e=>!filter||e.category===filter)
 return <section className={box}><h3>Balance {entries.reduce((sum,e)=>sum+e.amount,0).toFixed(2)}</h3><select aria-label="Category" onChange={e=>set(e.target.value)}><option value="">All transactions</option>{categories.map(c=><option key={c}>{c}</option>)}</select>{shown.map((entry,i)=><p key={i}>{entry.name} · {entry.amount.toFixed(2)}</p>)}<output>Spending {shown.reduce((sum,e)=>sum+Math.max(0,-e.amount),0).toFixed(2)}</output></section>
}
export function ReviewBoard({initialReviews,onReview}:{initialReviews:{stars:number;body:string}[];onReview?:(stars:number,body:string)=>void}){
 const [reviews,set]=useState(initialReviews),[filter,choose]=useState(0)
 const ratings=[5,4,3,2,1].map(n=><option key={n} value={n}>{n} stars</option>)
 return <section className={box}><select aria-label="Filter ratings" value={filter} onChange={e=>choose(+e.target.value)}><option value="0">All ratings</option>{ratings}</select>{reviews.filter(r=>!filter||r.stars===filter).map((r,i)=><p key={i}>{r.stars} / 5 · {r.body}</p>)}<form className={row} onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget),stars=Number(data.get("stars")),body=String(data.get("body")).trim();if(!body)return;set([{stars,body},...reviews]);choose(0);onReview?.(stars,body);e.currentTarget.reset()}}><select aria-label="Rating" name="stars">{ratings}</select><input aria-label="Review" required name="body"/><Button>Submit review</Button></form></section>
}
