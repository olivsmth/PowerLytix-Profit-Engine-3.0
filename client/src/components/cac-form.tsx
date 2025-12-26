import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cacInputSchema, type CACInput } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Megaphone, DollarSign, Cpu } from "lucide-react";

interface CACFormProps {
  inputs: CACInput;
  onChange: (inputs: CACInput) => void;
}

export function CACForm({ inputs, onChange }: CACFormProps) {
  const form = useForm<CACInput>({
    resolver: zodResolver(cacInputSchema),
    defaultValues: inputs,
  });

  const onSubmit = form.handleSubmit((data) => {
    onChange(data);
  });

  return (
    <Card className="hover-elevate">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-xl font-bold">CAC Inputs</CardTitle>
        <Users className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onChange={onSubmit} className="space-y-4">
            <FormField
              control={form.control}
              name="marketingCosts"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Megaphone className="h-4 w-4" /> Marketing Costs ($)
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      inputMode="decimal"
                      {...field}
                      value={field.value === 0 ? "0" : field.value}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "" || val === "0") {
                          field.onChange(0);
                        } else {
                          const parsed = parseFloat(val);
                          field.onChange(isNaN(parsed) ? 0 : parsed);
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
                      data-testid="input-marketing-costs"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="salesCommissions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" /> Sales Commissions ($)
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      inputMode="decimal"
                      {...field}
                      value={field.value === 0 ? "0" : field.value}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "" || val === "0") {
                          field.onChange(0);
                        } else {
                          const parsed = parseFloat(val);
                          field.onChange(isNaN(parsed) ? 0 : parsed);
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
                      data-testid="input-sales-commissions"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="softwareCosts"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Cpu className="h-4 w-4" /> Software/Tools ($)
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      inputMode="decimal"
                      {...field}
                      value={field.value === 0 ? "0" : field.value}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "" || val === "0") {
                          field.onChange(0);
                        } else {
                          const parsed = parseFloat(val);
                          field.onChange(isNaN(parsed) ? 0 : parsed);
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
                      data-testid="input-software-costs"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="otherAcquisitionCosts"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Other Acquisition Costs ($)</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      inputMode="decimal"
                      {...field}
                      value={field.value === 0 ? "0" : field.value}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "" || val === "0") {
                          field.onChange(0);
                        } else {
                          const parsed = parseFloat(val);
                          field.onChange(isNaN(parsed) ? 0 : parsed);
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
                      data-testid="input-other-cac"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="customersAcquired"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Customers Acquired</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      inputMode="decimal"
                      {...field}
                      value={field.value === 0 ? "0" : field.value}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "" || val === "0") {
                          field.onChange(0);
                        } else {
                          const parsed = parseInt(val);
                          field.onChange(isNaN(parsed) ? 0 : parsed);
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
                      data-testid="input-customers-acquired"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
