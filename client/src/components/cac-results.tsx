import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type CACResults } from "@shared/schema";
import { DollarSign, TrendingUp, Target } from "lucide-react";

interface CACResultsDisplayProps {
  results: CACResults;
}

export function CACResultsDisplay({ results }: CACResultsDisplayProps) {
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(val);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="bg-primary text-primary-foreground hover-elevate">
        <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total CAC</CardTitle>
          <Target className="h-4 w-4 opacity-70" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold" data-testid="text-total-cac">
            {formatCurrency(results.totalCAC)}
          </div>
          <p className="text-xs opacity-70">Average cost per new customer</p>
        </CardContent>
      </Card>

      <Card className="hover-elevate">
        <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Acquisition Spend</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold" data-testid="text-total-acquisition-spend">
            {formatCurrency(results.totalAcquisitionCost)}
          </div>
          <p className="text-xs text-muted-foreground">Combined marketing & sales effort</p>
        </CardContent>
      </Card>

      <Card className="hover-elevate">
        <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Marketing CAC</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-xl font-semibold" data-testid="text-marketing-cac">
            {formatCurrency(results.marketingCAC)}
          </div>
          <p className="text-xs text-muted-foreground">Marketing spend per customer</p>
        </CardContent>
      </Card>

      <Card className="hover-elevate">
        <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Sales CAC</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-xl font-semibold" data-testid="text-sales-cac">
            {formatCurrency(results.salesCAC)}
          </div>
          <p className="text-xs text-muted-foreground">Sales commissions per customer</p>
        </CardContent>
      </Card>
    </div>
  );
}
