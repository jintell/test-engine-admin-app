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

const representativeSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  title: z.string().min(1, "Please select a title"),
  role: z.string().min(1, "Please select a role"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  department: z.string().optional(),
  isPrimaryContact: z.boolean().default(true),
  canSignDocuments: z.boolean().default(false),
});

export type RepresentativeData = z.infer<typeof representativeSchema>;

interface RepresentativeFormProps {
  defaultValues?: Partial<RepresentativeData>;
  onSubmit: (data: RepresentativeData) => void;
  onBack: () => void;
}

const titles = [
  { value: "mr", label: "Mr." },
  { value: "ms", label: "Ms." },
  { value: "mrs", label: "Mrs." },
  { value: "dr", label: "Dr." },
  { value: "prof", label: "Prof." },
];

const roles = [
  { value: "admin", label: "Administrator" },
  { value: "director", label: "Director" },
  { value: "manager", label: "Program Manager" },
  { value: "coordinator", label: "Exam Coordinator" },
  { value: "other", label: "Other" },
];

export default function RepresentativeForm({
  defaultValues,
  onSubmit,
  onBack,
}: RepresentativeFormProps) {
  const form = useForm<RepresentativeData>({
      // @ts-ignore
    resolver: zodResolver(representativeSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      title: "",
      role: "",
      email: "",
      phone: "",
      department: "",
      isPrimaryContact: true,
      canSignDocuments: false,
      ...defaultValues,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={// @ts-ignore
          form.handleSubmit(onSubmit)}
            className="space-y-6"
            data-testid="representative-form">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Representative Information</h2>
          <p className="text-sm text-muted-foreground">
            Provide details about the primary contact person for this registration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField // @ts-ignore
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-title">
                      <SelectValue placeholder="Select title" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {titles.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField // @ts-ignore
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Role</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-role">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {roles.map((r) => (
                      <SelectItem key={r.value} value={r.value}>
                        {r.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField // @ts-ignore
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input placeholder="John" {...field} data-testid="input-first-name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField // @ts-ignore
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input placeholder="Doe" {...field} data-testid="input-last-name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField // @ts-ignore
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="john.doe@example.com"
                    {...field}
                    data-testid="input-rep-email"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField // @ts-ignore
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    {...field}
                    data-testid="input-rep-phone"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField // @ts-ignore
            control={form.control}
            name="department"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Department (Optional)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Academic Affairs"
                    {...field}
                    data-testid="input-department"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField // @ts-ignore
            control={form.control}
            name="isPrimaryContact"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 md:col-span-2 p-4 rounded-lg border">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    data-testid="checkbox-primary-contact"
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>Primary Contact</FormLabel>
                  <FormDescription>
                    This person will receive all communications regarding the registration.
                  </FormDescription>
                </div>
              </FormItem>
            )}
          />

          <FormField // @ts-ignore
            control={form.control}
            name="canSignDocuments"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 md:col-span-2 p-4 rounded-lg border">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    data-testid="checkbox-sign-documents"
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>Authorized to Sign Documents</FormLabel>
                  <FormDescription>
                    This person can sign agreements and contracts on behalf of the organization.
                  </FormDescription>
                </div>
              </FormItem>
            )}
          />
        </div>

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
