import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { rpeInputSchema, type RPEInput } from "@shared/schema";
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
import { Users2, DollarSign, Briefcase } from "lucide-react";

interface RPEFormProps {
  inputs: RPEInput;
  onChange: (inputs: RPEInput) => void;
}

export function RPEForm({ inputs, onChange }: RPEFormProps) {
  const form = useForm<RPEInput>({
    resolver: zodResolver(rpeInputSchema),
    defaultValues: inputs,
  });

  const onSubmit = form.handleSubmit((data) => {
    onChange(data);
  });

  return (
    <Card className="hover-elevate">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-xl font-bold">RPE Inputs</CardTitle>
        <Users2 className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onChange={onSubmit} className="space-y-4">
            <FormField
              control={form.control}
              name="totalRevenue"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" /> Total Annual Revenue ($)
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
                      data-testid="input-total-revenue"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fullTimeEmployees"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" /> Full-Time Employees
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
                      data-testid="input-fte"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="partTimeEmployees"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Part-Time Employees (0.5 FTE)</FormLabel>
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
                      data-testid="input-pte"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="contractors"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contractors / Freelancers</FormLabel>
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
                      data-testid="input-contractors"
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
