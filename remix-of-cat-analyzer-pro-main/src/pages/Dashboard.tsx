import { FileCheck, Clock, AlertTriangle, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MetricCard } from "@/components/MetricCard";
import { mockDashboard } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className="text-muted-foreground text-sm mt-1">Visão geral das análises de CAT</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="CATs Analisadas" value={mockDashboard.totalAnalisadas} subtitle="Total acumulado" icon={FileCheck} />
        <MetricCard title="Tempo Médio" value={mockDashboard.tempoMedio} subtitle="Por análise" icon={Clock} />
        <MetricCard title="Taxa de Erro" value={`${mockDashboard.taxaErro}%`} subtitle="Últimos 30 dias" icon={AlertTriangle} />
        <MetricCard title="Taxa de Aprovação" value="78%" subtitle="Últimos 30 dias" icon={TrendingUp} />
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Análises por Mês</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockDashboard.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 20% 90%)" />
                <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="aprovadas" name="Aprovadas" fill="hsl(142 71% 45%)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="revisao" name="Revisão" fill="hsl(38 92% 50%)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="reprovadas" name="Reprovadas" fill="hsl(0 72% 51%)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
