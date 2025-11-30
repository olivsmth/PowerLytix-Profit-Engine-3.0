import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Calculator, 
  Target, 
  TrendingUp, 
  PieChart, 
  Shield,
  Lightbulb,
  DollarSign
} from "lucide-react";

export function TutorialSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          CVP Analysis Tutorial
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Learn how to analyze your business profitability
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-primary/10 p-2">
                <Calculator className="h-4 w-4 text-primary" />
              </div>
              <CardTitle className="text-base">What is CVP?</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Cost-Volume-Profit analysis helps you understand how changes in costs, volume, and price affect your profits.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-[hsl(var(--profit-bg))] p-2">
                <Target className="h-4 w-4 text-[hsl(var(--profit))]" />
              </div>
              <CardTitle className="text-base">Why It Matters</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Make informed decisions about pricing, cost control, and sales targets to maximize your business profitability.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-[hsl(var(--warning-bg))] p-2">
                <Lightbulb className="h-4 w-4 text-[hsl(var(--warning))]" />
              </div>
              <CardTitle className="text-base">Key Insight</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Small changes in price or costs can have dramatic effects on your bottom line. CVP helps you see exactly how.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Key Concepts Explained</CardTitle>
          <CardDescription>
            Understanding the building blocks of CVP analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="contribution-margin">
              <AccordionTrigger className="text-left" data-testid="accordion-contribution-margin">
                <div className="flex items-center gap-2">
                  <PieChart className="h-4 w-4 text-chart-1" />
                  <span>Contribution Margin</span>
                  <Badge variant="secondary" className="ml-2">Essential</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-3">
                <p>
                  <strong className="text-foreground">What it is:</strong> The amount left from each sale after paying variable costs.
                </p>
                <p>
                  <strong className="text-foreground">Formula:</strong> Selling Price - Variable Cost per Unit
                </p>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <p className="font-medium text-foreground">Example: Coffee Shop</p>
                  <ul className="space-y-1">
                    <li>Selling Price: $5.00</li>
                    <li>Variable Cost (coffee, cup, lid): $2.00</li>
                    <li><strong className="text-foreground">Contribution Margin: $3.00</strong></li>
                  </ul>
                  <p className="mt-2">
                    Each coffee sold contributes $3.00 toward covering fixed costs and profit.
                  </p>
                </div>
                <p>
                  <strong className="text-foreground">Why it matters:</strong> Higher contribution margin means you need fewer sales to cover fixed costs and become profitable.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="break-even">
              <AccordionTrigger className="text-left" data-testid="accordion-break-even">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-chart-4" />
                  <span>Break-Even Point</span>
                  <Badge variant="secondary" className="ml-2">Critical</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-3">
                <p>
                  <strong className="text-foreground">What it is:</strong> The number of units you must sell to cover all costs - where you have zero profit or loss.
                </p>
                <p>
                  <strong className="text-foreground">Formula:</strong> Fixed Costs / Contribution Margin per Unit
                </p>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <p className="font-medium text-foreground">Example: Coffee Shop</p>
                  <ul className="space-y-1">
                    <li>Fixed Costs (rent, wages, utilities): $3,000/month</li>
                    <li>Contribution Margin: $3.00 per coffee</li>
                    <li><strong className="text-foreground">Break-Even: 1,000 coffees/month</strong></li>
                  </ul>
                  <p className="mt-2">
                    You need to sell 1,000 coffees just to cover your costs. Coffee #1,001 starts generating profit!
                  </p>
                </div>
                <p>
                  <strong className="text-foreground">Why it matters:</strong> Knowing your break-even helps you set realistic sales targets and make pricing decisions.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="fixed-vs-variable">
              <AccordionTrigger className="text-left" data-testid="accordion-costs">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-chart-5" />
                  <span>Fixed vs. Variable Costs</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <p className="font-medium text-foreground">Fixed Costs</p>
                    <p>Stay the same regardless of how much you sell:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Rent</li>
                      <li>Salaries</li>
                      <li>Insurance</li>
                      <li>Software subscriptions</li>
                    </ul>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <p className="font-medium text-foreground">Variable Costs</p>
                    <p>Change with each unit sold:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Raw materials</li>
                      <li>Packaging</li>
                      <li>Sales commissions</li>
                      <li>Shipping</li>
                    </ul>
                  </div>
                </div>
                <p>
                  <strong className="text-foreground">Pro tip:</strong> Lowering fixed costs reduces your break-even point. Lowering variable costs increases your contribution margin. Both improve profitability!
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="safety-margin">
              <AccordionTrigger className="text-left" data-testid="accordion-safety-margin">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-chart-2" />
                  <span>Safety Margin</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-3">
                <p>
                  <strong className="text-foreground">What it is:</strong> How much your sales can drop before you start losing money.
                </p>
                <p>
                  <strong className="text-foreground">Formula:</strong> (Current Sales - Break-Even Sales) / Current Sales × 100%
                </p>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <p className="font-medium text-foreground">Example: Coffee Shop</p>
                  <ul className="space-y-1">
                    <li>Current Sales: 2,000 coffees/month</li>
                    <li>Break-Even: 1,000 coffees/month</li>
                    <li><strong className="text-foreground">Safety Margin: 50%</strong></li>
                  </ul>
                  <p className="mt-2">
                    Sales could drop by 50% and you'd still break even. That's a healthy buffer!
                  </p>
                </div>
                <p>
                  <strong className="text-foreground">Target:</strong> A safety margin of 25% or higher is considered healthy for most businesses.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="profit-margin">
              <AccordionTrigger className="text-left" data-testid="accordion-profit-margin">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-chart-3" />
                  <span>Profit Margin</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-3">
                <p>
                  <strong className="text-foreground">What it is:</strong> The percentage of revenue that becomes profit after all costs.
                </p>
                <p>
                  <strong className="text-foreground">Formula:</strong> Net Profit / Total Revenue × 100%
                </p>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <p className="font-medium text-foreground">Example: Coffee Shop</p>
                  <ul className="space-y-1">
                    <li>Monthly Revenue: $10,000 (2,000 × $5)</li>
                    <li>Variable Costs: $4,000 (2,000 × $2)</li>
                    <li>Fixed Costs: $3,000</li>
                    <li>Net Profit: $3,000</li>
                    <li><strong className="text-foreground">Profit Margin: 30%</strong></li>
                  </ul>
                </div>
                <p>
                  <strong className="text-foreground">Benchmarks:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Under 5%: Thin margins, vulnerable to cost increases</li>
                  <li>5-15%: Average for many industries</li>
                  <li>15%+: Strong, healthy business</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">How to Use This Calculator</CardTitle>
          <CardDescription>
            Step-by-step guide to analyzing your business
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-medium">Enter Your Numbers</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Input your selling price, variable cost per unit, monthly fixed costs, and current sales volume. Use the sample data to see an example first.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-medium">Review Your Results</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  See your contribution margin, break-even point, current profit, and safety margin. Color-coded indicators show you what's healthy and what needs attention.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-medium">Read the Recommendations</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Get personalized advice based on your specific numbers. High-impact recommendations are prioritized to help you improve quickly.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-medium">Test Scenarios</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Create up to 3 "what-if" scenarios to compare different strategies. See how changing price, costs, or volume would affect your profit.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                5
              </div>
              <div>
                <p className="font-medium">Save Your Analysis</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Save your analyses to compare over time. Track how changes you implement affect your business profitability.
                </p>
              </div>
            </li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
