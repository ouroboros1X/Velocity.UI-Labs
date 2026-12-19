import { Badge } from "velocity-ui-labs/badge"
import { Separator } from "velocity-ui-labs"
import { ClientDemo } from "./client-demo"

export default function Page() {
  return <main className="min-h-screen bg-background p-8 text-foreground">
    <h1>Package consumer</h1>
    <Badge>Server rendered</Badge>
    <Separator />
    <ClientDemo />
  </main>
}
