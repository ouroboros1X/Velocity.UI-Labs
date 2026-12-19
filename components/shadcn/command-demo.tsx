// Adapted from shadcn/ui · registry/new-york-v4/examples/command-demo.tsx · see licenses/shadcn.md
"use client"

import { toast } from "sonner"
import { Calculator, Calendar, CreditCard, Settings, Smile, User } from "lucide-react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/shadcn/command"

export default function CommandDemo() {
  return (
    <Command className="h-auto w-full max-w-md rounded-2xl border p-1 shadow-xl">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem onSelect={(value) => toast("Selected " + value)}>
            <Calendar />
            <span>Calendar</span>
          </CommandItem>
          <CommandItem onSelect={(value) => toast("Selected " + value)}>
            <Smile />
            <span>Search Emoji</span>
          </CommandItem>
          <CommandItem disabled>
            <Calculator />
            <span>Calculator</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem onSelect={(value) => toast("Selected " + value)}>
            <User />
            <span>Profile</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={(value) => toast("Selected " + value)}>
            <CreditCard />
            <span>Billing</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={(value) => toast("Selected " + value)}>
            <Settings />
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
