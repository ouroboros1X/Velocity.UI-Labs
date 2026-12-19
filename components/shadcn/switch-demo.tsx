// Adapted from shadcn/ui · registry/new-york-v4/examples/switch-demo.tsx · see licenses/shadcn.md
import { Label } from "@/components/shadcn/label"
import { Switch } from "@/components/shadcn/switch"

export default function SwitchDemo() {
  return (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  )
}
