import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { CVPInput, CVPResults } from "@shared/schema";
import { formatCurrency } from "@/lib/cvp-calculations";

interface CVPChartsProps {
  inputs: CVPInput;
  results: CVPResults;
}

export function BreakEvenChart({ inputs, results }: CVPChartsProps) {
  const { sellingPrice, variableCost, fixedCosts } = inputs;
  const { breakEvenUnits } = results;
  
  const maxUnits = Math.max(breakEvenUnits * 1.5, inputs.currentVolume * 1.3, 100);
  const step = Math.ceil(maxUnits / 8);
  
  const data = [];
  for (let units = 0; units <= maxUnits; units += step) {
    const revenue = units * sellingPrice;
    const totalCosts = (units * variableCost) + fixedCosts;
    const profit = revenue - totalCosts;
    data.push({
      units,
      revenue,
      totalCosts,
      profit,
      fixedCosts,
    });
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Break-Even Analysis</CardTitle>
        <CardDescription>
          Revenue vs. costs at different volume levels
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full" data-testid="chart-break-even">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis 
                dataKey="units" 
                tickFormatter={(v) => v.toLocaleString()}
                tick={{ fontSize: 12 }}
                className="text-muted-foreground"
              />
              <YAxis 
                tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`}
                tick={{ fontSize: 12 }}
                className="text-muted-foreground"
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  formatCurrency(value),
                  name === "revenue" ? "Revenue" : name === "totalCosts" ? "Total Costs" : "Fixed Costs"
                ]}
                labelFormatter={(label) => `${label.toLocaleString()} units`}
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Legend />
              <ReferenceLine 
                x={breakEvenUnits} 
                stroke="hsl(var(--warning))" 
                strokeDasharray="5 5"
                label={{ value: "Break-Even", position: "top", fill: "hsl(var(--warning))", fontSize: 11 }}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="hsl(var(--chart-1))" 
                strokeWidth={2}
                dot={false}
                name="Revenue"
              />
              <Line 
                type="monotone" 
                dataKey="totalCosts" 
                stroke="hsl(var(--chart-5))" 
                strokeWidth={2}
                dot={false}
                name="Total Costs"
              />
              <Line 
                type="monotone" 
                dataKey="fixedCosts" 
                stroke="hsl(var(--muted-foreground))" 
                strokeWidth={1}
                strokeDasharray="5 5"
                dot={false}
                name="Fixed Costs"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

interface ProfitImpactChartProps {
  currentProfit: number;
  scenarios?: Array<{ name: string; profit: number; color: string }>;
}

export function ProfitImpactChart({ currentProfit, scenarios = [] }: ProfitImpactChartProps) {
  const data = [
    { name: "Current", profit: currentProfit, fill: "hsl(var(--chart-1))" },
    ...scenarios.map((s) => ({ name: s.name, profit: s.profit, fill: s.color })),
  ];

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Profit Comparison</CardTitle>
        <CardDescription>
          Current vs. potential profit scenarios
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full" data-testid="chart-profit-impact">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12 }}
                className="text-muted-foreground"
              />
              <YAxis 
                tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`}
                tick={{ fontSize: 12 }}
                className="text-muted-foreground"
              />
              <Tooltip
                formatter={(value: number) => [formatCurrency(value), "Profit"]}
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <ReferenceLine y={0} stroke="hsl(var(--border))" />
              <Bar 
                dataKey="profit" 
                radius={[4, 4, 0, 0]}
                maxBarSize={60}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
