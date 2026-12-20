import { StatementMatchBlock } from "@/components/velocity/library/blocks/tables/statement-match-block"

const statement = [
  { id: "s1", label: "Cloud hosting", date: "Dec 12", amount: -4800 },
  { id: "s2", label: "Client transfer", date: "Dec 14", amount: 125000 },
]

const ledger = [
  { id: "l1", label: "Hosting invoice", date: "Dec 11", amount: -4800 },
  { id: "l2", label: "Studio invoice #114", date: "Dec 14", amount: 125000 },
  { id: "l3", label: "Software renewal", date: "Dec 13", amount: -2500 },
]

export default function StatementMatchDemo(_props: { variant?: string }) {
  return <StatementMatchBlock statement={statement} ledger={ledger} />
}
