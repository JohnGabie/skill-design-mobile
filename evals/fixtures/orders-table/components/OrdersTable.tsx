"use client";

import { useState } from "react";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type Order = {
  id: string;
  customer: string;
  email: string;
  status: "pago" | "pendente" | "enviado" | "cancelado";
  method: string;
  items: number;
  total: number;
  placedAt: string;
};

const statusVariant = {
  pago: "default",
  pendente: "secondary",
  enviado: "outline",
  cancelado: "destructive",
} as const;

export function OrdersTable({ orders }: { orders: Order[] }) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="rounded-lg border border-border">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="text-sm text-muted-foreground">
          {selected.length > 0 ? `${selected.length} selecionados` : `${orders.length} pedidos`}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled={!selected.length}>Exportar</Button>
          <Button variant="outline" size="sm" disabled={!selected.length}>Marcar como enviado</Button>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10" />
            <TableHead>Pedido</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Pagamento</TableHead>
            <TableHead className="text-right">Itens</TableHead>
            <TableHead className="text-right">
              <button className="inline-flex items-center gap-1 hover:text-foreground">
                Total <ArrowUpDown className="size-3" />
              </button>
            </TableHead>
            <TableHead>Data</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((o) => (
            <TableRow key={o.id} data-state={selected.includes(o.id) && "selected"}>
              <TableCell>
                <Checkbox checked={selected.includes(o.id)} onCheckedChange={() => toggle(o.id)} />
              </TableCell>
              <TableCell className="font-mono text-xs">{o.id}</TableCell>
              <TableCell>
                <div className="font-medium">{o.customer}</div>
                <div className="text-xs text-muted-foreground">{o.email}</div>
              </TableCell>
              <TableCell><Badge variant={statusVariant[o.status]}>{o.status}</Badge></TableCell>
              <TableCell className="text-sm text-muted-foreground">{o.method}</TableCell>
              <TableCell className="text-right tabular-nums">{o.items}</TableCell>
              <TableCell className="text-right tabular-nums">
                R$ {o.total.toFixed(2)}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{o.placedAt}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="size-7">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Ver detalhes</DropdownMenuItem>
                    <DropdownMenuItem>Reenviar recibo</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Cancelar pedido</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
