"use client"

import { Attachment, AttachmentTitle, AttachmentDescription, AttachmentContent } from "./attachment"
import { Bubble, BubbleGroup, BubbleContent } from "./bubble"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./chart"
import { BarChart, Bar, XAxis } from "recharts"
import { CodeBlock, CodeBlockHeader, CodeBlockContent, CodeBlockCopyButton } from "./code-block"
import { DirectionProvider } from "./direction"
import { Marker, MarkerContent } from "./marker"
import { Message, MessageHeader, MessageContent } from "./message"
import { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent } from "./message-scroller"
import { Questionnaire, QuestionnaireItem, QuestionnaireTitle, QuestionnaireChoices, QuestionnaireChoice } from "./questionnaire"
import { Trace, TraceLine, TraceTitle, TraceDescription } from "./trace"
import { FileText } from "lucide-react"
import { useState } from "react"
import { Button } from "./button"

export function AttachmentDemo() {
  return <Attachment><FileText/><AttachmentContent><AttachmentTitle>Release notes.pdf</AttachmentTitle>
    <AttachmentDescription>216 KB</AttachmentDescription></AttachmentContent></Attachment>
}
export function BubbleDemo() {
  return <BubbleGroup><Bubble><BubbleContent>Ready to share the prototype?</BubbleContent></Bubble>
    <Bubble align="end"><BubbleContent>Just sent it!</BubbleContent></Bubble></BubbleGroup>
}
export function ChartDemo() {
  return <ChartContainer className="w-full max-w-md" config={{visits:{label:"Visits",color:"#7664ed"}}}>
    <BarChart data={[24,48,35,78,56,88,68].map((visits,i)=>({visits,day:"MTWTFSS"[i]}))}>
      <XAxis dataKey="day"/><ChartTooltip content={<ChartTooltipContent/>}/>
      <Bar dataKey="visits" radius={6} fill="var(--color-visits)"/>
    </BarChart>
  </ChartContainer>
}
export function CodeDemo() {
  const code = 'const theme = "midnight"'
  return <CodeBlock><CodeBlockHeader>theme.ts<CodeBlockCopyButton value={code}/></CodeBlockHeader>
    <CodeBlockContent>{code}</CodeBlockContent></CodeBlock>
}
export function DirectionDemo() {
  const [rtl,set] = useState(true)
  return <DirectionProvider dir={rtl?"rtl":"ltr"}><Button dir={rtl?"rtl":"ltr"} onClick={()=>set(!rtl)}>
    <span>01</span><span>{rtl?"Right to left":"Left to right"}</span><span>02</span>
  </Button></DirectionProvider>
}
export function MarkerDemo() {
  return <Marker><MarkerContent>Today · 9:45 AM</MarkerContent></Marker>
}
export function MessageDemo() {
  return <Message><MessageHeader>Aria · 2m ago</MessageHeader><MessageContent>I've updated the color tokens.</MessageContent></Message>
}
export function ScrollerDemo() {
  return <div className="h-56 w-80"><MessageScrollerProvider><MessageScroller><MessageScrollerViewport><MessageScrollerContent>
    {Array.from({length:24},(_,i)=><p className="border-b p-3 text-sm" key={i}>Revision {i+1} saved</p>)}
  </MessageScrollerContent></MessageScrollerViewport></MessageScroller></MessageScrollerProvider></div>
}
export function QuestionDemo() {
  return <Questionnaire><QuestionnaireItem name="platform"><QuestionnaireTitle>Which platform are you building for?</QuestionnaireTitle>
    <QuestionnaireChoices>{["Web","Mobile","Desktop"].map(x=><QuestionnaireChoice key={x} value={x}>{x}</QuestionnaireChoice>)}</QuestionnaireChoices>
  </QuestionnaireItem></Questionnaire>
}
export function TraceDemo() {
  return <Trace>{["Reading files","Checking types","Build complete"].map((x,i)=>
    <TraceLine key={x}><TraceTitle>{x}</TraceTitle><TraceDescription>{[124,780,945][i]} ms</TraceDescription></TraceLine>)}</Trace>
}
