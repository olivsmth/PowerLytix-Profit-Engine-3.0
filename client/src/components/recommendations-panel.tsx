import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  DollarSign, 
  PieChart, 
  Scissors, 
  Target, 
  Package, 
  Rocket,
  Shield,
  Lightbulb
} from "lucide-react";
import type { Recommendation } from "@shared/schema";

interface RecommendationsPanelProps {
  recommendations: Recommendation[];
}

const iconMap = {
  TrendingUp,
  DollarSign,
  PieChart,
  Scissors,
  Target,
  Package,
  Rocket,
  Shield,
};

export function RecommendationsPanel({ recommendations }: RecommendationsPanelProps) {
  if (recommendations.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            Smart Recommendations
          </CardTitle>
          <CardDescription>
            Enter your business numbers to receive personalized advice
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <Lightbulb className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Fill in the calculator to get personalized recommendations for improving your profitability.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Smart Recommendations
        </CardTitle>
        <CardDescription>
          {recommendations.length} actionable insight{recommendations.length !== 1 ? "s" : ""} for your business
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {recommendations.map((rec) => {
          const Icon = iconMap[rec.icon as keyof typeof iconMap] || Target;
          const categoryColors = {
            price: "border-l-[hsl(var(--chart-1))]",
            cost: "border-l-[hsl(var(--chart-2))]",
            volume: "border-l-[hsl(var(--chart-4))]",
            margin: "border-l-[hsl(var(--chart-3))]",
          };

          return (
            <div
              key={rec.id}
              className={`p-4 rounded-lg bg-muted/50 border-l-4 ${categoryColors[rec.category]}`}
              data-testid={`recommendation-${rec.id}`}
            >
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-background p-2 shrink-0">
                  <Icon className="h-4 w-4 text-foreground" />
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-medium text-sm">{rec.title}</h4>
                    <Badge 
                      variant={rec.priority === "high" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {rec.priority === "high" ? "High Impact" : "Medium Impact"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                  <p className="text-xs font-medium text-primary">{rec.impact}</p>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
