import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Plus, 
  Trash2, 
  Copy,
  TrendingUp,
  TrendingDown,
  Target
} from "lucide-react";
import type { CVPInput, ScenarioComparison } from "@shared/schema";
import { calculateCVP, formatCurrency, formatNumber, formatPercent, SCENARIO_COLORS } from "@/lib/cvp-calculations";

interface ScenarioComparisonProps {
  baseInputs: CVPInput;
  scenarios: ScenarioComparison[];
  onScenariosChange: (scenarios: ScenarioComparison[]) => void;
}

export function ScenarioComparisonSection({ baseInputs, scenarios, onScenariosChange }: ScenarioComparisonProps) {
  const addScenario = () => {
    if (scenarios.length >= 3) return;
    
    const newScenario: ScenarioComparison = {
      id: `scenario-${Date.now()}`,
      name: `Scenario ${scenarios.length + 1}`,
      inputs: { ...baseInputs },
      results: calculateCVP(baseInputs),
      color: SCENARIO_COLORS[scenarios.length] || SCENARIO_COLORS[0],
    };
    
    onScenariosChange([...scenarios, newScenario]);
  };

  const updateScenario = (id: string, field: keyof CVPInput, value: number) => {
    const updated = scenarios.map((s) => {
      if (s.id !== id) return s;
      const newInputs = { ...s.inputs, [field]: value };
      return {
        ...s,
        inputs: newInputs,
        results: calculateCVP(newInputs),
      };
    });
    onScenariosChange(updated);
  };

  const updateScenarioName = (id: string, name: string) => {
    const updated = scenarios.map((s) => 
      s.id === id ? { ...s, name } : s
    );
    onScenariosChange(updated);
  };

  const deleteScenario = (id: string) => {
    onScenariosChange(scenarios.filter((s) => s.id !== id));
  };

  const duplicateScenario = (scenario: ScenarioComparison) => {
    if (scenarios.length >= 3) return;
    
    const newScenario: ScenarioComparison = {
      ...scenario,
      id: `scenario-${Date.now()}`,
      name: `${scenario.name} (Copy)`,
      color: SCENARIO_COLORS[scenarios.length] || SCENARIO_COLORS[0],
    };
    
    onScenariosChange([...scenarios, newScenario]);
  };

  const baseResults = calculateCVP(baseInputs);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-lg font-semibold">Scenario Comparison</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Test different strategies side by side
          </p>
        </div>
        <Button
          onClick={addScenario}
          disabled={scenarios.length >= 3}
          data-testid="button-add-scenario"
        >
          <Plus className="h-4 w-4 mr-1.5" />
          Add Scenario
        </Button>
      </div>

      {scenarios.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <Target className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-medium mb-1">No Scenarios Yet</h3>
              <p className="text-sm text-muted-foreground max-w-sm mb-4">
                Create scenarios to test different pricing, cost, or volume strategies and compare results.
              </p>
              <Button onClick={addScenario} data-testid="button-add-first-scenario">
                <Plus className="h-4 w-4 mr-1.5" />
                Create First Scenario
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {scenarios.map((scenario) => (
            <Card key={scenario.id} className="relative overflow-visible">
              <div 
                className="absolute top-0 left-0 right-0 h-1 rounded-t-lg"
                style={{ backgroundColor: scenario.color }}
              />
              <CardHeader className="pb-3 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <Input
                    value={scenario.name}
                    onChange={(e) => updateScenarioName(scenario.id, e.target.value)}
                    className="font-medium text-base h-8 px-2 border-transparent hover:border-input focus:border-input"
                    data-testid={`input-scenario-name-${scenario.id}`}
                  />
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => duplicateScenario(scenario)}
                      disabled={scenarios.length >= 3}
                      data-testid={`button-duplicate-${scenario.id}`}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteScenario(scenario.id)}
                      className="text-destructive hover:text-destructive"
                      data-testid={`button-delete-${scenario.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Price</Label>
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">$</span>
                      <Input
                        type="number"
                        step="0.01"
                        value={scenario.inputs.sellingPrice || ""}
                        onChange={(e) => updateScenario(scenario.id, "sellingPrice", parseFloat(e.target.value) || 0)}
                        className="h-8 pl-5 text-sm"
                        data-testid={`input-price-${scenario.id}`}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Var. Cost</Label>
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">$</span>
                      <Input
                        type="number"
                        step="0.01"
                        value={scenario.inputs.variableCost || ""}
                        onChange={(e) => updateScenario(scenario.id, "variableCost", parseFloat(e.target.value) || 0)}
                        className="h-8 pl-5 text-sm"
                        data-testid={`input-varcost-${scenario.id}`}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Fixed Costs</Label>
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">$</span>
                      <Input
                        type="number"
                        step="1"
                        value={scenario.inputs.fixedCosts || ""}
                        onChange={(e) => updateScenario(scenario.id, "fixedCosts", parseFloat(e.target.value) || 0)}
                        className="h-8 pl-5 text-sm"
                        data-testid={`input-fixed-${scenario.id}`}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Volume</Label>
                    <Input
                      type="number"
                      value={scenario.inputs.currentVolume || ""}
                      onChange={(e) => updateScenario(scenario.id, "currentVolume", parseInt(e.target.value) || 0)}
                      className="h-8 text-sm"
                      data-testid={`input-volume-${scenario.id}`}
                    />
                  </div>
                </div>

                <div className="pt-3 border-t space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Profit</span>
                    <span className={`font-semibold flex items-center gap-1 ${
                      scenario.results.currentProfit >= 0 
                        ? "text-[hsl(var(--profit))]" 
                        : "text-[hsl(var(--loss))]"
                    }`}>
                      {scenario.results.currentProfit >= 0 ? (
                        <TrendingUp className="h-3.5 w-3.5" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" />
                      )}
                      {formatCurrency(Math.abs(scenario.results.currentProfit))}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">vs. Current</span>
                    <span className={`font-medium ${
                      scenario.results.currentProfit > baseResults.currentProfit 
                        ? "text-[hsl(var(--profit))]" 
                        : scenario.results.currentProfit < baseResults.currentProfit
                        ? "text-[hsl(var(--loss))]"
                        : "text-muted-foreground"
                    }`}>
                      {scenario.results.currentProfit > baseResults.currentProfit ? "+" : ""}
                      {formatCurrency(scenario.results.currentProfit - baseResults.currentProfit)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Break-Even</span>
                    <span className="font-medium">{formatNumber(scenario.results.breakEvenUnits)} units</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Margin</span>
                    <span className="font-medium">{formatPercent(scenario.results.contributionMarginPercent)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
