import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScoreBar } from "@/components/ScoreBar";
import { mockExtractedData, mockValidations, mockScore, mockFeedback } from "@/data/mockData";
import {
  MapPin, User, Building2, HardHat, FileText, PenTool,
  CheckCircle, XCircle, AlertTriangle, Brain, RefreshCw, Edit, Download,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function SectionHeader({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon className="h-4 w-4 text-primary" />
      <h4 className="font-medium text-sm">{title}</h4>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm">{value}</p>
    </div>
  );
}

export default function Analise() {
  const d = mockExtractedData;

  const scoreColor = mockScore.geral >= 80 ? "text-success" : mockScore.geral >= 50 ? "text-warning" : "text-destructive";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Resultado da Análise</h2>
          <p className="text-muted-foreground text-sm mt-1">CAT-2024-0847.pdf</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm"><Edit className="mr-1.5 h-3.5 w-3.5" />Corrigir dados</Button>
          <Button variant="outline" size="sm"><RefreshCw className="mr-1.5 h-3.5 w-3.5" />Reprocessar</Button>
          <Button size="sm"><Download className="mr-1.5 h-3.5 w-3.5" />Gerar relatório</Button>
        </div>
      </div>

      <Tabs defaultValue="extracao" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 max-w-lg">
          <TabsTrigger value="extracao">Extração</TabsTrigger>
          <TabsTrigger value="validacao">Validação</TabsTrigger>
          <TabsTrigger value="score">Score</TabsTrigger>
          <TabsTrigger value="feedback">Feedback IA</TabsTrigger>
        </TabsList>

        {/* EXTRAÇÃO */}
        <TabsContent value="extracao" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="shadow-sm">
              <CardContent className="pt-5 space-y-5">
                <div>
                  <SectionHeader icon={MapPin} title="Dados da Obra/Serviço" />
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Contrato" value={d.obra.contrato} />
                    <Field label="Prazo" value={d.obra.prazoContratual} />
                    <Field label="Início" value={d.obra.periodoInicio} />
                    <Field label="Fim" value={d.obra.periodoFim} />
                    <div className="col-span-2">
                      <Field label="Endereço" value={d.obra.endereco} />
                    </div>
                    <Field label="Parcelas Executadas" value={d.obra.parcelasExecutadas} />
                  </div>
                </div>
                <Separator />
                <div>
                  <SectionHeader icon={User} title="Contratante" />
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Tipo" value={d.contratante.tipo} />
                    <Field label="Documento" value={d.contratante.documento} />
                    <div className="col-span-2">
                      <Field label="Nome/Razão Social" value={d.contratante.nome} />
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <SectionHeader icon={Building2} title="Contratada" />
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Razão Social" value={d.contratada.razaoSocial} />
                    <Field label="CNPJ" value={d.contratada.cnpj} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card className="shadow-sm">
                <CardContent className="pt-5">
                  <SectionHeader icon={HardHat} title="Responsáveis Técnicos" />
                  <div className="space-y-3">
                    {d.responsaveis.map((r, i) => (
                      <div key={i} className="p-3 rounded-lg bg-secondary/50 space-y-1.5">
                        <p className="text-sm font-medium">{r.nome}</p>
                        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                          <span>Título: {r.titulo}</span>
                          <span>RNP: {r.rnp}</span>
                          <span className="col-span-2">CREA: {r.crea}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardContent className="pt-5">
                  <SectionHeader icon={FileText} title="Descrição dos Serviços" />
                  <p className="text-sm text-muted-foreground mb-3">{d.servicos.descricao}</p>
                  <div className="rounded-lg border overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-secondary/50">
                        <tr>
                          <th className="text-left p-2 font-medium">Item</th>
                          <th className="text-left p-2 font-medium">Un.</th>
                          <th className="text-right p-2 font-medium">Qtd.</th>
                        </tr>
                      </thead>
                      <tbody>
                        {d.servicos.quantitativos.map((q, i) => (
                          <tr key={i} className="border-t">
                            <td className="p-2">{q.item}</td>
                            <td className="p-2">{q.unidade}</td>
                            <td className="p-2 text-right">{q.quantidade}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardContent className="pt-5">
                  <SectionHeader icon={PenTool} title="Assinaturas" />
                  <div className="space-y-2">
                    <Field label="Representante do Contratante" value={d.assinaturas.representanteContratante} />
                    <Field label="Profissional Habilitado" value={d.assinaturas.profissionalHabilitado} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* VALIDAÇÃO */}
        <TabsContent value="validacao" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />Aprovados
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {mockValidations.aprovados.map((v, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-3.5 w-3.5 text-success mt-0.5 shrink-0" />
                    <span>{v}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-destructive" />Erros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {mockValidations.erros.map((v, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <XCircle className="h-3.5 w-3.5 text-destructive mt-0.5 shrink-0" />
                    <span>{v}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-warning" />Alertas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {mockValidations.alertas.map((v, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <AlertTriangle className="h-3.5 w-3.5 text-warning mt-0.5 shrink-0" />
                    <span>{v}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* SCORE */}
        <TabsContent value="score" className="space-y-4">
          <Card className="shadow-sm max-w-lg">
            <CardContent className="pt-6 space-y-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Score Geral</p>
                <p className={`text-5xl font-bold ${scoreColor}`}>{mockScore.geral}</p>
                <p className="text-xs text-muted-foreground mt-1">de 100 pontos</p>
              </div>
              <Separator />
              <div className="space-y-4">
                <ScoreBar label="Completude" score={mockScore.completude} />
                <ScoreBar label="Consistência" score={mockScore.consistencia} />
                <ScoreBar label="Confiabilidade" score={mockScore.confiabilidade} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FEEDBACK IA */}
        <TabsContent value="feedback" className="space-y-4">
          <Card className="shadow-sm max-w-2xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" />Feedback Inteligente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-lg bg-accent/50 border border-primary/10">
                <p className="text-sm leading-relaxed">{mockFeedback}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
