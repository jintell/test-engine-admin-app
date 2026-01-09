import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

const programSchema = z.object({
  programs: z.array(z.string()).min(1, "Please select at least one program"),
  estimatedCandidates: z.string().min(1, "Please select estimated candidates"),
  preferredStartDate: z.string().min(1, "Please select a preferred start date"),
  examFormat: z.string().min(1, "Please select an exam format"),
  specialAccommodations: z.boolean().default(false),
  accommodationDetails: z.string().optional(),
});

export type ProgramPreferencesData = z.infer<typeof programSchema>;


interface ProgramPreferencesFormProps {
  defaultValues?: Partial<ProgramPreferencesData>;
  onSubmit: (data: ProgramPreferencesData) => void;
  onBack: () => void;
}

const thisYear = new Date().getFullYear();

const availablePrograms = [
  { id: "general-cert", label: "General Certification Exam", description: "Foundational certification for all levels" },
  { id: "advanced-cert", label: "Advanced Certification", description: "Professional-level advanced certification" },
  { id: "specialist", label: "Specialist Certification", description: "Domain-specific specialist credentials" },
  { id: "professional", label: "Professional License Exam", description: "Industry professional licensing" },
  { id: "assessment", label: "Skills Assessment", description: "Competency-based skills evaluation" },
];

const candidateRanges = [
  { value: "1-50", label: "1-50 candidates" },
  { value: "51-200", label: "51-200 candidates" },
  { value: "201-500", label: "201-500 candidates" },
  { value: "501-1000", label: "501-1000 candidates" },
  { value: "1000+", label: "More than 1000 candidates" },
];

const startDates = [
  { value: `"q1-${thisYear}`, label: `Q1 ${thisYear} (Jan - Mar)` },
  { value: `q2-${thisYear}`, label: `Q2 ${thisYear} (Apr - Jun)` },
  { value: `q3-${thisYear}`, label: `Q3 ${thisYear} (Jul - Sep)` },
  { value: `q4-${thisYear}`, label: `Q4 ${thisYear} (Oct - Dec)` },
];

const examFormats = [
  { value: "online-proctored", label: "Online Proctored" },
  { value: "in-person", label: "In-Person at Testing Center" },
  { value: "hybrid", label: "Hybrid (Both Options)" },
  { value: "paper-based", label: "Paper-Based" },
];

export default function ProgramPreferencesForm({
  defaultValues,
  onSubmit,
  onBack,
}: ProgramPreferencesFormProps) {
    const form = useForm<ProgramPreferencesData>({
        // @ts-ignore
    resolver: zodResolver(programSchema),
    defaultValues: {
      programs: [],
      estimatedCandidates: "",
      preferredStartDate: "",
      examFormat: "",
      specialAccommodations: false,
      accommodationDetails: "",
      ...defaultValues,
    },
  });

  const watchAccommodations = form.watch("specialAccommodations");

  return (
    <Form {...form}>
      <form onSubmit={// @ts-ignore
          form.handleSubmit(onSubmit)}
            className="space-y-6"
            data-testid="program-preferences-form">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Program Preferences</h2>
          <p className="text-sm text-muted-foreground">
            Select the examination programs your organization wants to participate in.
          </p>
        </div>

        <FormField
            // @ts-ignore
          control={form.control}
          name="programs"
          render={() => (
            <FormItem>
              <FormLabel>Available Programs</FormLabel>
              <FormDescription>Select all programs that apply to your organization.</FormDescription>
              <div className="space-y-3 mt-2">
                {availablePrograms.map((program) => (
                  <FormField
                    key={program.id}
                      // @ts-ignore
                    control={form.control}
                    name="programs"
                    render={({ field }) => (
                      <FormItem key={program.id}>
                        <Card
                          className={`transition-colors ${
                            field.value?.includes(program.id)
                              ? "border-primary bg-primary/5"
                              : ""
                          }`}
                        >
                          <CardContent className="flex items-start gap-3 p-4">
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(program.id)}
                                onCheckedChange={(checked) => {
                                  const updatedValue = checked
                                    ? [...(field.value || []), program.id]
                                    : field.value?.filter((v) => v !== program.id) || [];
                                  field.onChange(updatedValue);
                                }}
                                data-testid={`checkbox-program-${program.id}`}
                              />
                            </FormControl>
                            <div className="space-y-1">
                              <FormLabel className="font-medium cursor-pointer">
                                {program.label}
                              </FormLabel>
                              <p className="text-sm text-muted-foreground">
                                {program.description}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </FormItem>
                    )}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
              // @ts-ignore
            control={form.control}
            name="estimatedCandidates"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Estimated Number of Candidates</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-candidates">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {candidateRanges.map((range) => (
                      <SelectItem key={range.value} value={range.value}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
              // @ts-ignore
            control={form.control}
            name="preferredStartDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred Start Date</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-start-date">
                      <SelectValue placeholder="Select quarter" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {startDates.map((date) => (
                      <SelectItem key={date.value} value={date.value}>
                        {date.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
              // @ts-ignore
            control={form.control}
            name="examFormat"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Preferred Exam Format</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-exam-format">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {examFormats.map((format) => (
                      <SelectItem key={format.value} value={format.value}>
                        {format.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
            // @ts-ignore
          control={form.control}
          name="specialAccommodations"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 rounded-lg border">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  data-testid="checkbox-accommodations"
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>Special Accommodations Required</FormLabel>
                <FormDescription>
                  Check if any candidates will require special testing accommodations.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />

        {watchAccommodations && (
          <FormField
              // @ts-ignore
            control={form.control}
            name="accommodationDetails"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Accommodation Details</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Describe the accommodations needed"
                    {...field}
                    data-testid="input-accommodation-details"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <div className="flex justify-between gap-4 pt-4">
          <Button type="button" variant="outline" onClick={onBack} data-testid="button-back">
            Back
          </Button>
          <Button type="submit" data-testid="button-next">
            Continue
          </Button>
        </div>
      </form>
    </Form>
  );
}
