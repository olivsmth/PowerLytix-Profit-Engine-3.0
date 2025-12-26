import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useAnalytics } from "@/hooks/useAnalytics";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ThemeToggle } from "@/components/theme-toggle";
import { 
  Calculator, 
  GitCompare, 
  Save, 
  BookOpen,
  BarChart3,
  X,
  LogIn,
  LogOut,
  User,
  Target,
  Users2
} from "lucide-react";
import type { CVPInput, ScenarioComparison, Scenario, CACInput, RPEInput } from "@shared/schema";
import { calculateCVP, generateRecommendations, SAMPLE_DATA } from "@/lib/cvp-calculations";
import { calculateCAC, CAC_SAMPLE_DATA } from "@/lib/cac-calculations";
import { calculateRPE, RPE_SAMPLE_DATA } from "@/lib/rpe-calculations";
import { CalculatorForm } from "@/components/calculator-form";
import { CACForm } from "@/components/cac-form";
import { CACResultsDisplay } from "@/components/cac-results";
import { RPEForm } from "@/components/rpe-form";
import { RPEResultsDisplay } from "@/components/rpe-results";
import { ResultsDisplay } from "@/components/results-display";
import { RecommendationsPanel } from "@/components/recommendations-panel";
import { BreakEvenChart, ProfitImpactChart } from "@/components/cvp-charts";
import { ScenarioComparisonSection } from "@/components/scenario-comparison";
import { SavedScenariosSection, type SavedScenario } from "@/components/saved-scenarios";
import { TutorialSection } from "@/components/tutorial-section";

function scenarioToSavedScenario(scenario: Scenario): SavedScenario {
  return {
    id: scenario.id,
    name: scenario.name,
    inputs: {
      sellingPrice: scenario.sellingPrice,
      variableCost: scenario.variableCost,
      fixedCosts: scenario.fixedCosts,
      currentVolume: scenario.currentVolume,
    },
    results: {
      contributionMargin: scenario.contributionMargin,
      contributionMarginPercent: scenario.contributionMarginPercent,
      breakEvenUnits: scenario.breakEvenUnits,
      breakEvenDollars: scenario.breakEvenDollars,
      currentProfit: scenario.currentProfit,
      profitMargin: scenario.profitMargin,
      safetyMargin: scenario.safetyMargin,
      safetyMarginUnits: scenario.safetyMarginUnits,
      revenue: scenario.currentVolume * scenario.sellingPrice,
      totalVariableCosts: scenario.currentVolume * scenario.variableCost,
      totalCosts: (scenario.currentVolume * scenario.variableCost) + scenario.fixedCosts,
    },
    savedAt: scenario.createdAt?.toString() || new Date().toISOString(),
  };
}

export default function Home() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const { trackEvent } = useAnalytics();
  const [activeTab, setActiveTab] = useState("calculator");
  const [showWelcome, setShowWelcome] = useState(true);
  const [inputs, setInputs] = useState<CVPInput>({
    sellingPrice: 0,
    variableCost: 0,
    fixedCosts: 0,
    currentVolume: 0,
  });
  const [cacInputs, setCacInputs] = useState<CACInput>({
    marketingCosts: 0,
    salesCommissions: 0,
    softwareCosts: 0,
    otherAcquisitionCosts: 0,
    customersAcquired: 1,
  });
  const [rpeInputs, setRpeInputs] = useState<RPEInput>({
    totalRevenue: 0,
    fullTimeEmployees: 0,
    partTimeEmployees: 0,
    contractors: 0,
  });
  const [scenarios, setScenarios] = useState<ScenarioComparison[]>([]);

  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem("powerlytix-welcome-dismissed");
    if (hasSeenWelcome) {
      setShowWelcome(false);
    }
  }, []);

  const { data: savedScenariosData, isLoading: isLoadingScenarios } = useQuery<Scenario[]>({
    queryKey: ["/api/scenarios"],
  });

  const savedScenarios: SavedScenario[] = (savedScenariosData || []).map(scenarioToSavedScenario);

  const results = calculateCVP(inputs);
  const recommendations = generateRecommendations(inputs, results);
  const cacResults = calculateCAC(cacInputs);
  const rpeResults = calculateRPE(rpeInputs);

  const createScenarioMutation = useMutation({
    mutationFn: async (scenarioData: {
      name: string;
      inputs: CVPInput;
      results: ReturnType<typeof calculateCVP>;
    }) => {
      const id = `saved-${Date.now()}`;
      const payload = {
        id,
        name: scenarioData.name,
        sellingPrice: scenarioData.inputs.sellingPrice,
        variableCost: scenarioData.inputs.variableCost,
        fixedCosts: scenarioData.inputs.fixedCosts,
        currentVolume: scenarioData.inputs.currentVolume,
        contributionMargin: scenarioData.results.contributionMargin,
        contributionMarginPercent: scenarioData.results.contributionMarginPercent,
        breakEvenUnits: scenarioData.results.breakEvenUnits,
        breakEvenDollars: scenarioData.results.breakEvenDollars,
        currentProfit: scenarioData.results.currentProfit,
        profitMargin: scenarioData.results.profitMargin,
        safetyMargin: scenarioData.results.safetyMargin,
        safetyMarginUnits: scenarioData.results.safetyMarginUnits,
      };
      return apiRequest("POST", "/api/scenarios", payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/scenarios"] });
      trackEvent('scenario_saved', {
        profit: results.currentProfit,
        breakEvenUnits: results.breakEvenUnits,
      });
      toast({
        title: "Analysis saved",
        description: "Your CVP analysis has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Save failed",
        description: "Could not save your analysis. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteScenarioMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/scenarios/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/scenarios"] });
      toast({
        title: "Analysis deleted",
        description: "The saved analysis has been removed.",
      });
    },
    onError: () => {
      toast({
        title: "Delete failed",
        description: "Could not delete the analysis. Please try again.",
        variant: "destructive",
      });
    },
  });

  const hasValidInputs = inputs.sellingPrice > 0 && inputs.currentVolume > 0;

  const lastTrackedInputs = useRef<string>("");
  
  useEffect(() => {
    if (hasValidInputs) {
      const inputKey = `${inputs.sellingPrice}-${inputs.variableCost}-${inputs.fixedCosts}-${inputs.currentVolume}`;
      if (inputKey !== lastTrackedInputs.current) {
        lastTrackedInputs.current = inputKey;
        trackEvent('calculation', {
          sellingPrice: inputs.sellingPrice,
          variableCost: inputs.variableCost,
          fixedCosts: inputs.fixedCosts,
          currentVolume: inputs.currentVolume,
          profit: results.currentProfit,
        });
      }
    }
  }, [hasValidInputs, inputs, results.currentProfit, trackEvent]);

  const handleSaveScenario = () => {
    if (!hasValidInputs) {
      toast({
        title: "Cannot save",
        description: "Enter valid business numbers before saving.",
        variant: "destructive",
      });
      return;
    }

    createScenarioMutation.mutate({
      name: `Analysis ${new Date().toLocaleDateString()}`,
      inputs,
      results,
    });
  };

  const handleLoadScenario = (scenario: SavedScenario) => {
    setInputs(scenario.inputs);
    setActiveTab("calculator");
    toast({
      title: "Analysis loaded",
      description: `Loaded "${scenario.name}" into the calculator.`,
    });
  };

  const handleDeleteSavedScenario = (id: string) => {
    deleteScenarioMutation.mutate(id);
  };

  const dismissWelcome = () => {
    setShowWelcome(false);
    localStorage.setItem("powerlytix-welcome-dismissed", "true");
  };

  const scenarioChartData = scenarios.map((s) => ({
    name: s.name,
    profit: s.results.currentProfit,
    color: s.color,
  }));

  const getUserInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
    }
    if (user?.email) {
      return user.email[0].toUpperCase();
    }
    return "U";
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" data-testid="header-logo">
            <div className="rounded-lg bg-primary p-1.5">
              <BarChart3 className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">PowerLytix</h1>
              <p className="text-xs text-muted-foreground leading-none">Profit Engine</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="text-sm text-muted-foreground hidden md:block mr-2" data-testid="text-tagline">
              CVP Analysis Made Simple
            </div>
            
            <ThemeToggle />
            
            {isAuthLoading ? (
              <Skeleton className="h-9 w-20" />
            ) : isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8" data-testid="avatar-user">
                  <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || "User"} />
                  <AvatarFallback>{getUserInitials()}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium hidden sm:inline" data-testid="text-username">
                  {user.firstName || user.email?.split("@")[0] || "User"}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.location.href = "/api/logout"}
                  data-testid="button-logout"
                >
                  <LogOut className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">Sign Out</span>
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-4 py-6">
        {showWelcome && (
          <div className="mb-6 relative rounded-lg border bg-gradient-to-r from-primary/5 to-primary/10 p-6 pr-12" data-testid="welcome-banner">
            <button
              onClick={dismissWelcome}
              className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
              data-testid="button-dismiss-welcome"
              aria-label="Dismiss welcome message"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-semibold text-lg mb-2" data-testid="text-welcome-title">Welcome to PowerLytix Profit Engine</h2>
            <p className="text-sm text-muted-foreground mb-4">
              The smart CVP calculator that helps small business owners understand their profitability. 
              Enter your numbers, get instant insights, and test different strategies.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <Button
                size="sm"
                onClick={() => {
                  setInputs(SAMPLE_DATA);
                  dismissWelcome();
                  trackEvent('sample_data_loaded');
                }}
                data-testid="button-try-sample"
              >
                Try Sample Data
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setActiveTab("tutorial");
                  dismissWelcome();
                  trackEvent('tutorial_viewed');
                }}
                data-testid="button-learn-more"
              >
                <BookOpen className="h-4 w-4 mr-1.5" />
                Learn CVP Basics
              </Button>
            </div>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full grid grid-cols-6 mb-6" data-testid="tabs-navigation">
            <TabsTrigger value="calculator" className="gap-1.5" data-testid="tab-calculator">
              <Calculator className="h-4 w-4" />
              <span className="hidden sm:inline">CVP</span>
            </TabsTrigger>
            <TabsTrigger value="cac" className="gap-1.5" data-testid="tab-cac">
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">CAC</span>
            </TabsTrigger>
            <TabsTrigger value="rpe" className="gap-1.5" data-testid="tab-rpe">
              <Users2 className="h-4 w-4" />
              <span className="hidden sm:inline">RPE</span>
            </TabsTrigger>
            <TabsTrigger value="scenarios" className="gap-1.5" data-testid="tab-scenarios">
              <GitCompare className="h-4 w-4" />
              <span className="hidden sm:inline">Scenarios</span>
            </TabsTrigger>
            <TabsTrigger value="saved" className="gap-1.5" data-testid="tab-saved">
              <Save className="h-4 w-4" />
              <span className="hidden sm:inline">Saved</span>
            </TabsTrigger>
            <TabsTrigger value="tutorial" className="gap-1.5" data-testid="tab-tutorial">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Tutorial</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="rpe" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RPEForm inputs={rpeInputs} onChange={setRpeInputs} />
              <RPEResultsDisplay results={rpeResults} />
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <h3 className="font-semibold mb-2">About RPE (Revenue Per Employee)</h3>
              <p className="text-sm text-muted-foreground">
                Revenue per employee is a efficiency ratio used to determine how much revenue is generated per individual working at the company. 
                Higher ratios indicate a more productive workforce and better operational efficiency. 
                FTE (Full-Time Equivalent) calculations help normalize the impact of part-time staff and contractors.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="cac" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CACForm inputs={cacInputs} onChange={setCacInputs} />
              <CACResultsDisplay results={cacResults} />
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <h3 className="font-semibold mb-2">About CAC (Customer Acquisition Cost)</h3>
              <p className="text-sm text-muted-foreground">
                CAC measures how much your business spends to acquire a new customer. 
                A lower CAC means your marketing and sales efforts are more efficient. 
                Compare your CAC against your Customer Lifetime Value (LTV) to ensure long-term profitability.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="calculator" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <CalculatorForm inputs={inputs} onChange={setInputs} />
                <RecommendationsPanel recommendations={recommendations} />
              </div>
              <div className="space-y-6">
                <ResultsDisplay results={results} inputs={inputs} recommendations={recommendations} />
                {hasValidInputs && (
                  <BreakEvenChart inputs={inputs} results={results} />
                )}
              </div>
            </div>
            {hasValidInputs && scenarioChartData.length > 0 && (
              <ProfitImpactChart 
                currentProfit={results.currentProfit} 
                scenarios={scenarioChartData}
              />
            )}
          </TabsContent>

          <TabsContent value="scenarios" className="mt-0">
            <ScenarioComparisonSection
              baseInputs={inputs}
              scenarios={scenarios}
              onScenariosChange={setScenarios}
            />
            {scenarios.length > 0 && (
              <div className="mt-6">
                <ProfitImpactChart 
                  currentProfit={results.currentProfit} 
                  scenarios={scenarios.map((s) => ({
                    name: s.name,
                    profit: s.results.currentProfit,
                    color: s.color,
                  }))}
                />
              </div>
            )}
          </TabsContent>

          <TabsContent value="saved" className="mt-0">
            {isLoadingScenarios ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-8 w-48" />
                  <Skeleton className="h-9 w-32" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-48 w-full" />
                  ))}
                </div>
              </div>
            ) : (
              <SavedScenariosSection
                savedScenarios={savedScenarios}
                onLoad={handleLoadScenario}
                onDelete={handleDeleteSavedScenario}
                onSave={handleSaveScenario}
                canSave={hasValidInputs}
                isSaving={createScenarioMutation.isPending}
                isDeleting={deleteScenarioMutation.isPending}
              />
            )}
          </TabsContent>

          <TabsContent value="tutorial" className="mt-0">
            <TutorialSection />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t mt-12">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p data-testid="text-footer-brand">PowerLytix Profit Engine - CVP Analysis for Small Business</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
