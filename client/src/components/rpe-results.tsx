import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type RPEResults } from "@shared/schema";
import { DollarSign, Users, TrendingUp } from "lucide-react";

interface RPEResultsDisplayProps {
  results: RPEResults;
}

export function RPEResultsDisplay({ results }: RPEResultsDisplayProps) {
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(val);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="bg-primary text-primary-foreground hover-elevate">
        <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Revenue per FTE</CardTitle>
          <TrendingUp className="h-4 w-4 opacity-70" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold" data-testid="text-revenue-per-fte">
            {formatCurrency(results.revenuePerFTE)}
          </div>
          <p className="text-xs opacity-70">Based on Full-Time Equivalent</p>
        </CardContent>
      </Card>

      <Card className="hover-elevate">
        <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total FTE Count</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold" data-testid="text-total-fte">
            {results.totalFTE.toFixed(1)}
          </div>
          <p className="text-xs text-muted-foreground">Standardized workforce size</p>
        </CardContent>
      </Card>

      <Card className="hover-elevate">
        <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Revenue per Headcount</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-xl font-semibold" data-testid="text-revenue-per-headcount">
            {formatCurrency(results.revenuePerEmployee)}
          </div>
          <p className="text-xs text-muted-foreground">Revenue across all staff</p>
        </CardContent>
      </Card>
    </div>
  );
}
