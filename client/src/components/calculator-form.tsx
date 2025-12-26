import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { HelpCircle, RefreshCw, FileDown } from "lucide-react";
import type { CVPInput } from "@shared/schema";
import { SAMPLE_DATA } from "@/lib/cvp-calculations";

interface CalculatorFormProps {
  inputs: CVPInput;
  onChange: (inputs: CVPInput) => void;
}

interface InputFieldProps {
  label: string;
  tooltip: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  testId: string;
}

function InputField({ label, tooltip, value, onChange, prefix, suffix, testId }: InputFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        <Label htmlFor={testId} className="text-sm font-medium">
          {label}
        </Label>
        <Tooltip>
          <TooltipTrigger asChild>
            <button type="button" className="text-muted-foreground hover:text-foreground transition-colors">
              <HelpCircle className="h-3.5 w-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="max-w-xs">
            <p className="text-sm">{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </div>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
            {prefix}
          </span>
        )}
        <Input
          id={testId}
          type="text"
          inputMode="decimal"
          value={value === 0 ? "0" : value}
          onChange={(e) => {
            const val = e.target.value;
            if (val === "" || val === "0") {
              onChange(0);
            } else {
              const parsed = parseFloat(val);
              onChange(isNaN(parsed) ? 0 : parsed);
            }
          }}
          onFocus={(e) => {
            if (e.target.value === "0") {
              e.target.value = "";
            }
          }}
          onBlur={(e) => {
            if (e.target.value === "") {
              e.target.value = "0";
            }
          }}
          className={prefix ? "pl-7" : suffix ? "pr-12" : ""}
          data-testid={testId}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

export function CalculatorForm({ inputs, onChange }: CalculatorFormProps) {
  const handleLoadSample = () => {
    onChange(SAMPLE_DATA);
  };

  const handleClear = () => {
    onChange({
      sellingPrice: 0,
      variableCost: 0,
      fixedCosts: 0,
      currentVolume: 0,
    });
  };

  return (
    <Card className="h-fit">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <CardTitle className="text-lg">Business Inputs</CardTitle>
            <CardDescription className="mt-1">
              Enter your product or service details
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleLoadSample}
              data-testid="button-load-sample"
            >
              <FileDown className="h-4 w-4 mr-1.5" />
              Sample
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              data-testid="button-clear"
            >
              <RefreshCw className="h-4 w-4 mr-1.5" />
              Clear
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <InputField
          label="Selling Price per Unit"
          tooltip="The price you charge customers for one unit of your product or service."
          value={inputs.sellingPrice}
          onChange={(value) => onChange({ ...inputs, sellingPrice: value })}
          prefix="$"
          testId="input-selling-price"
        />
        <InputField
          label="Variable Cost per Unit"
          tooltip="Direct costs that change with each unit sold: materials, packaging, shipping, commissions."
          value={inputs.variableCost}
          onChange={(value) => onChange({ ...inputs, variableCost: value })}
          prefix="$"
          testId="input-variable-cost"
        />
        <InputField
          label="Fixed Costs (Monthly)"
          tooltip="Costs that stay the same regardless of sales: rent, salaries, insurance, subscriptions."
          value={inputs.fixedCosts}
          onChange={(value) => onChange({ ...inputs, fixedCosts: value })}
          prefix="$"
          testId="input-fixed-costs"
        />
        <InputField
          label="Current Monthly Volume"
          tooltip="How many units you currently sell (or plan to sell) per month."
          value={inputs.currentVolume}
          onChange={(value) => onChange({ ...inputs, currentVolume: Math.floor(value) })}
          suffix="units"
          testId="input-current-volume"
        />
      </CardContent>
    </Card>
  );
}
