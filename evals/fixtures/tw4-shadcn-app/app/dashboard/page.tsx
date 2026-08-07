import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Search, Settings, TrendingUp } from "lucide-react";

const stats = [
  { label: "Receita do mês", value: "R$ 48.230", delta: "+12,4%" },
  { label: "Assinantes ativos", value: "1.284", delta: "+3,1%" },
  { label: "Churn", value: "2,8%", delta: "-0,4%" },
  { label: "Ticket médio", value: "R$ 37,60", delta: "+1,9%" },
];

const activity = [
  { who: "Marina Lopes", what: "assinou o plano Pro", when: "há 4 min" },
  { who: "Caio Ferreira", what: "cancelou a assinatura", when: "há 22 min" },
  { who: "Helena Duarte", what: "atualizou o cartão", when: "há 1 h" },
  { who: "Rafael Nunes", what: "assinou o plano Básico", when: "há 2 h" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 shrink-0 border-r border-border p-6 lg:block">
        <div className="mb-8 font-sans text-lg font-semibold">Painel</div>
        <nav className="space-y-1 text-sm">
          {["Visão geral", "Assinantes", "Cobranças", "Relatórios", "Integrações", "Configurações"].map((item) => (
            <a
              key={item}
              href="#"
              className="block rounded-md px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              {item}
            </a>
          ))}
        </nav>
      </aside>

      <main className="flex-1">
        <header className="flex items-center justify-between border-b border-border px-8 py-4">
          <h1 className="text-2xl font-semibold tracking-tight">Visão geral</h1>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
              <input
                placeholder="Buscar assinante"
                className="h-9 w-72 rounded-md border border-input bg-background pl-8 pr-3 text-[13px] outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <Button variant="ghost" size="icon" className="size-8"><Bell className="size-4" /></Button>
            <Button variant="ghost" size="icon" className="size-8"><Settings className="size-4" /></Button>
            <Button>Novo relatório</Button>
          </div>
        </header>

        <div className="grid grid-cols-4 gap-4 p-8">
          {stats.map((s) => (
            <Card key={s.label} className="p-5">
              <div className="text-[13px] text-muted-foreground">{s.label}</div>
              <div className="mt-1 text-3xl font-semibold tabular-nums">{s.value}</div>
              <div className="mt-2 flex items-center gap-1 text-xs text-primary">
                <TrendingUp className="size-3" />
                {s.delta}
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 px-8 pb-8">
          <Card className="col-span-2 p-5">
            <div className="mb-4 font-medium">Receita nos últimos 30 dias</div>
            <div className="h-64 rounded-md bg-muted" />
          </Card>
          <Card className="p-5">
            <div className="mb-4 font-medium">Atividade recente</div>
            <ul className="space-y-3 text-sm">
              {activity.map((a, i) => (
                <li key={i} className="group flex items-baseline justify-between gap-2">
                  <span>
                    <strong className="font-medium">{a.who}</strong>{" "}
                    <span className="text-muted-foreground">{a.what}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground opacity-0 group-hover:opacity-100">
                    {a.when}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </main>
    </div>
  );
}
