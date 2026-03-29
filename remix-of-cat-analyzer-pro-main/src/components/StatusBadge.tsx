import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: "Aprovado" | "Revisão" | "Reprovado";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variants: Record<string, string> = {
    Aprovado: "bg-success/10 text-success border-success/20 hover:bg-success/15",
    Revisão: "bg-warning/10 text-warning border-warning/20 hover:bg-warning/15",
    Reprovado: "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/15",
  };

  return (
    <Badge variant="outline" className={variants[status]}>
      {status}
    </Badge>
  );
}
