import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Save, 
  Trash2, 
  Download,
  Calendar,
  TrendingUp,
  TrendingDown,
  FolderOpen,
  Loader2
} from "lucide-react";
import type { CVPInput, CVPResults } from "@shared/schema";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/cvp-calculations";

export interface SavedScenario {
  id: string;
  name: string;
  inputs: CVPInput;
  results: CVPResults;
  savedAt: string;
}

interface SavedScenariosProps {
  savedScenarios: SavedScenario[];
  onLoad: (scenario: SavedScenario) => void;
  onDelete: (id: string) => void;
  onSave: () => void;
  canSave: boolean;
  isSaving?: boolean;
  isDeleting?: boolean;
}

export function SavedScenariosSection({ 
  savedScenarios, 
  onLoad, 
  onDelete, 
  onSave,
  canSave,
  isSaving = false,
  isDeleting = false,
}: SavedScenariosProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-lg font-semibold" data-testid="text-saved-title">Saved Analyses</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Your saved CVP calculations for future reference
          </p>
        </div>
        <Button
          onClick={onSave}
          disabled={!canSave || isSaving}
          data-testid="button-save-current"
        >
          {isSaving ? (
            <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-1.5" />
          )}
          {isSaving ? "Saving..." : "Save Current"}
        </Button>
      </div>

      {savedScenarios.length === 0 ? (
        <Card data-testid="empty-state-saved">
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <FolderOpen className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-medium mb-1" data-testid="text-no-saved">No Saved Analyses</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                Complete a CVP analysis and save it here for future reference. Your data is stored securely on the server.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedScenarios.map((scenario) => (
            <Card key={scenario.id} className="hover-elevate" data-testid={`card-saved-${scenario.id}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <CardTitle className="text-base truncate" data-testid={`text-name-${scenario.id}`}>
                      {scenario.name}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <Calendar className="h-3 w-3" />
                      <span data-testid={`text-date-${scenario.id}`}>
                        {new Date(scenario.savedAt).toLocaleDateString()}
                      </span>
                    </CardDescription>
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                    scenario.results.currentProfit >= 0 
                      ? "bg-[hsl(var(--profit-bg))] text-[hsl(var(--profit))]" 
                      : "bg-[hsl(var(--loss-bg))] text-[hsl(var(--loss))]"
                  }`} data-testid={`badge-profit-${scenario.id}`}>
                    {scenario.results.currentProfit >= 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {formatCurrency(Math.abs(scenario.results.currentProfit))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">Selling Price</p>
                    <p className="font-medium" data-testid={`text-price-${scenario.id}`}>
                      {formatCurrency(scenario.inputs.sellingPrice)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Variable Cost</p>
                    <p className="font-medium" data-testid={`text-varcost-${scenario.id}`}>
                      {formatCurrency(scenario.inputs.variableCost)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Fixed Costs</p>
                    <p className="font-medium" data-testid={`text-fixed-${scenario.id}`}>
                      {formatCurrency(scenario.inputs.fixedCosts)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Volume</p>
                    <p className="font-medium" data-testid={`text-volume-${scenario.id}`}>
                      {formatNumber(scenario.inputs.currentVolume)} units
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs">Break-Even</p>
                      <p className="font-medium" data-testid={`text-breakeven-${scenario.id}`}>
                        {formatNumber(scenario.results.breakEvenUnits)} units
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Margin</p>
                      <p className="font-medium" data-testid={`text-margin-${scenario.id}`}>
                        {formatPercent(scenario.results.contributionMarginPercent)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => onLoad(scenario)}
                    data-testid={`button-load-${scenario.id}`}
                  >
                    <Download className="h-3.5 w-3.5 mr-1" />
                    Load
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(scenario.id)}
                    disabled={isDeleting}
                    className="text-destructive hover:text-destructive"
                    data-testid={`button-delete-saved-${scenario.id}`}
                  >
                    {isDeleting ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="h-3.5 w-3.5" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
