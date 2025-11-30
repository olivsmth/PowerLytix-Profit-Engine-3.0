import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  DollarSign, 
  Percent, 
  Shield,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileDown
} from "lucide-react";
import type { CVPResults, CVPInput, Recommendation } from "@shared/schema";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/cvp-calculations";
import { generateCVPReport } from "@/lib/pdf-export";
import { useAnalytics } from "@/hooks/useAnalytics";

interface ResultsDisplayProps {
  results: CVPResults;
  inputs?: CVPInput;
  recommendations?: Recommendation[];
}

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  status: "profit" | "loss" | "warning" | "neutral";
  icon: typeof TrendingUp;
  testId: string;
}

function MetricCard({ title, value, subtitle, status, icon: Icon, testId }: MetricCardProps) {
  const statusClasses = {
    profit: "bg-[hsl(var(--profit-bg))] border-[hsl(var(--profit-border))]",
    loss: "bg-[hsl(var(--loss-bg))] border-[hsl(var(--loss-border))]",
    warning: "bg-[hsl(var(--warning-bg))] border-[hsl(var(--warning-border))]",
    neutral: "bg-card border-card-border",
  };

  const iconClasses = {
    profit: "text-[hsl(var(--profit))]",
    loss: "text-[hsl(var(--loss))]",
    warning: "text-[hsl(var(--warning))]",
    neutral: "text-muted-foreground",
  };

  const valueClasses = {
    profit: "text-[hsl(var(--profit))]",
    loss: "text-[hsl(var(--loss))]",
    warning: "text-[hsl(var(--warning))]",
    neutral: "text-foreground",
  };

  return (
    <div 
      className={`rounded-lg border p-4 ${statusClasses[status]}`}
      data-testid={testId}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1 flex-1 min-w-0">
          <p className="text-sm font-medium text-muted-foreground truncate">{title}</p>
          <p className={`text-2xl font-bold tracking-tight ${valueClasses[status]}`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div className={`rounded-full p-2 ${status === "neutral" ? "bg-muted" : ""}`}>
          <Icon className={`h-5 w-5 ${iconClasses[status]}`} />
        </div>
      </div>
    </div>
  );
}

export function ResultsDisplay({ results, inputs, recommendations = [] }: ResultsDisplayProps) {
  const { trackEvent } = useAnalytics();
  const {
    contributionMargin,
    contributionMarginPercent,
    breakEvenUnits,
    breakEvenDollars,
    currentProfit,
    profitMargin,
    safetyMargin,
    safetyMarginUnits,
  } = results;

  const isProfitable = currentProfit >= 0;
  const marginStatus = contributionMarginPercent >= 30 ? "profit" : contributionMarginPercent >= 20 ? "warning" : "loss";
  const safetyStatus = safetyMargin >= 25 ? "profit" : safetyMargin >= 10 ? "warning" : "loss";
  const profitMarginStatus = profitMargin >= 15 ? "profit" : profitMargin >= 5 ? "warning" : profitMargin >= 0 ? "neutral" : "loss";

  const hasValidData = inputs && inputs.sellingPrice > 0 && inputs.currentVolume > 0;

  const handleExportPDF = () => {
    if (!inputs) return;
    generateCVPReport({
      inputs,
      results,
      recommendations,
    });
    trackEvent('pdf_export', {
      profit: results.currentProfit,
      isProfitable: results.currentProfit >= 0,
    });
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="text-lg">Analysis Results</CardTitle>
          <div className="flex items-center gap-2">
            {hasValidData && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportPDF}
                data-testid="button-export-pdf"
              >
                <FileDown className="h-4 w-4 mr-1" />
                Export PDF
              </Button>
            )}
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${
              isProfitable 
                ? "bg-[hsl(var(--profit-bg))] text-[hsl(var(--profit))]" 
                : "bg-[hsl(var(--loss-bg))] text-[hsl(var(--loss))]"
            }`}>
              {isProfitable ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Profitable
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" />
                  Operating at Loss
                </>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <MetricCard
            title="Contribution Margin"
            value={formatCurrency(contributionMargin)}
            subtitle={`${formatPercent(contributionMarginPercent)} per unit`}
            status={marginStatus}
            icon={Percent}
            testId="metric-contribution-margin"
          />
          <MetricCard
            title="Break-Even Point"
            value={`${formatNumber(breakEvenUnits)} units`}
            subtitle={formatCurrency(breakEvenDollars)}
            status="neutral"
            icon={Target}
            testId="metric-break-even"
          />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <MetricCard
            title="Monthly Profit/Loss"
            value={formatCurrency(Math.abs(currentProfit))}
            subtitle={isProfitable ? "Net Profit" : "Net Loss"}
            status={isProfitable ? "profit" : "loss"}
            icon={isProfitable ? TrendingUp : TrendingDown}
            testId="metric-profit-loss"
          />
          <MetricCard
            title="Profit Margin"
            value={formatPercent(profitMargin)}
            subtitle="Of total revenue"
            status={profitMarginStatus}
            icon={DollarSign}
            testId="metric-profit-margin"
          />
        </div>

        <MetricCard
          title="Safety Margin"
          value={formatPercent(safetyMargin)}
          subtitle={`${formatNumber(Math.abs(safetyMarginUnits))} units ${safetyMarginUnits >= 0 ? "above" : "below"} break-even`}
          status={safetyStatus}
          icon={safetyMarginUnits >= 0 ? Shield : AlertTriangle}
          testId="metric-safety-margin"
        />
      </CardContent>
    </Card>
  );
}
