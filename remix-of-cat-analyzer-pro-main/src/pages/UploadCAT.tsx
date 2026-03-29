import { useState, useCallback } from "react";
import { Upload, FileText, Loader2, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

type UploadState = "idle" | "uploaded" | "processing" | "done";

export default function UploadCAT() {
  const [state, setState] = useState<UploadState>("idle");
  const [fileName, setFileName] = useState("");
  const navigate = useNavigate();

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setFileName(file.name);
      setState("uploaded");
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setState("uploaded");
    }
  }, []);

  const handleProcess = () => {
    setState("processing");
    setTimeout(() => {
      setState("done");
      setTimeout(() => navigate("/analise"), 800);
    }, 2500);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h2 className="text-2xl font-semibold">Upload de CAT</h2>
        <p className="text-muted-foreground text-sm mt-1">Envie o PDF da Certidão de Acervo Técnico para análise</p>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Enviar Documento</CardTitle>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            {state === "idle" && (
              <motion.div
                key="dropzone"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <label
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg p-12 cursor-pointer hover:border-primary/50 hover:bg-accent/50 transition-colors"
                >
                  <Upload className="h-10 w-10 text-muted-foreground mb-3" />
                  <p className="text-sm font-medium">Arraste o PDF aqui ou clique para selecionar</p>
                  <p className="text-xs text-muted-foreground mt-1">Formatos aceitos: PDF (máx. 10MB)</p>
                  <input type="file" accept=".pdf" className="hidden" onChange={handleFileSelect} />
                </label>
              </motion.div>
            )}

            {state === "uploaded" && (
              <motion.div
                key="uploaded"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-4"
              >
                <div className="flex items-center justify-center gap-3 p-4 bg-accent rounded-lg">
                  <FileText className="h-8 w-8 text-accent-foreground" />
                  <div className="text-left">
                    <p className="text-sm font-medium">{fileName}</p>
                    <p className="text-xs text-muted-foreground">Pronto para processar</p>
                  </div>
                </div>
                <Button onClick={handleProcess} className="w-full">
                  Processar CAT
                </Button>
              </motion.div>
            )}

            {state === "processing" && (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center py-12 space-y-4"
              >
                <Loader2 className="h-10 w-10 text-primary animate-spin" />
                <div className="text-center">
                  <p className="text-sm font-medium">Processando CAT...</p>
                  <p className="text-xs text-muted-foreground mt-1">Executando OCR e análise com IA</p>
                </div>
                <div className="w-full max-w-xs space-y-2">
                  {["Extraindo texto (OCR)", "Identificando campos", "Validando dados"].map((step, i) => (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.7 }}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-slow" />
                      {step}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {state === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-12 space-y-3"
              >
                <CheckCircle className="h-12 w-12 text-success" />
                <p className="text-sm font-medium">Análise concluída!</p>
                <p className="text-xs text-muted-foreground">Redirecionando para os resultados...</p>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
