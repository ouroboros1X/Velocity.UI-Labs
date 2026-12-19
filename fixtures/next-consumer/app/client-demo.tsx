"use client"

import { useState } from "react"
import { Button, NumberField, SearchField, Popover, PopoverTrigger, PopoverContent } from "velocity-ui-labs"
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "velocity-ui-labs/dialog"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "velocity-ui-labs/carousel"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "velocity-ui-labs/chart"
import { Line, LineChart } from "recharts"
import { AgentPlan } from "velocity-ui-labs/blocks/agent-plan"
import { DataGrid } from "velocity-ui-labs/controls/data-grid"
import { RadioButtonGroup } from "velocity-ui-labs/controls/radiobuttongroup"

export function ClientDemo() {
  const [count, setCount] = useState(2)
  const [search, setSearch] = useState("")
  return <div className="space-y-4">
    <Dialog><DialogTrigger asChild><Button>Open dialog</Button></DialogTrigger>
      <DialogContent><DialogTitle>Settings</DialogTitle><DialogDescription>Change settings.</DialogDescription></DialogContent>
    </Dialog>
    <Popover><PopoverTrigger asChild><Button>Open popover</Button></PopoverTrigger><PopoverContent>Popover content</PopoverContent></Popover>
    <NumberField aria-label="Quantity" value={count} onValueChange={setCount} min={0} max={10} />
    <SearchField aria-label="Search" value={search} onValueChange={setSearch} />
    <Carousel><CarouselContent><CarouselItem>First slide</CarouselItem><CarouselItem>Second slide</CarouselItem></CarouselContent>
      <CarouselPrevious /><CarouselNext />
    </Carousel>
    <ChartContainer config={{}} className="h-40 w-64"><LineChart data={[{ value: 2 }, { value: 5 }]}><Line dataKey="value" /><ChartTooltip content={<ChartTooltipContent />} /></LineChart></ChartContainer>
    <DataGrid label="Projects" rows={[{ id: "b", name: "Beta" }, { id: "a", name: "Alpha" }]}
      getRowId={row => row.id} selectable columns={[{ id: "name", header: "Name", cell: row => row.name, sortValue: row => row.name }]} />
    <RadioButtonGroup label="Plan" options={[{ value: "basic", label: "Basic" }, { value: "pro", label: "Pro" }]} />
    <AgentPlan steps={[{ id: "review", title: "Review changes" }]} />
  </div>
}
