import { useForm, Controller } from "react-hook-form";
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
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {Separator} from "@/components/ui/separator";
import React, {useEffect} from "react";

const organizationSchema = z.object({
    name: z.string().min(2, "Organization name must be at least 2 characters"),
    type: z.string().min(1, "Please select an organization type"),
    registrationNumber: z.string().min(1, "Registration number is required"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    address: z.string().min(5, "Address must be at least 5 characters"),
    city: z.string().min(2, "City is required"),
    state: z.string().min(2, "State/Province is required"),
    postalCode: z.string().min(3, "Postal code is required"),
    country: z.string().min(2, "Country is required"),
    website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
    description: z.string().optional(),
    countryCode: z.string().optional(),
});

export type OrganizationData = z.infer<typeof organizationSchema>;

interface OrganizationFormProps {
    defaultValues?: Partial<OrganizationData>;
    onSubmit: (data: OrganizationData) => void;
    onBack?: () => void;
}

const organizationTypes = [
    { value: "school", label: "School / Educational Institution" },
    { value: "university", label: "University / College" },
    { value: "corporate", label: "Corporate / Business" },
    { value: "government", label: "Government Agency" },
    { value: "nonprofit", label: "Non-Profit Organization" },
    { value: "other", label: "Other" },
];

interface Countries {
    name: string;
    capital: string;
    flag: string;
    dialingCode: string;
    continentCode: number;
    isoAlpha2: string | 'US';
    isoAlpha3: string;
}

interface States {
    name: string;
    code: string;
    postalCode: string;
    countryCode: string;
}

export default function OrganizationForm({
                                             defaultValues,
                                             onSubmit,
                                             onBack,
                                         }: OrganizationFormProps) {
    const form = useForm<OrganizationData>({
        resolver: zodResolver(organizationSchema),
        defaultValues: {
            name: "",
            type: "",
            registrationNumber: "",
            email: "",
            phone: "",
            address: "",
            city: "",
            state: "",
            postalCode: "",
            country: "",
            website: "",
            description: "",
            countryCode: "US",
            ...defaultValues,
        },
    });
    const [countryInfo, setCountryInfo] = React.useState<Countries[]>([]);
    const [stateInfo, setStateInfo] = React.useState<States[]>([]);

    const updateCountry = (value: string) => {
        const selectedCountry = countryInfo.find((c) => c.isoAlpha2 === value);
        // @ts-ignore
        form.setValue("country", selectedCountry?.name);
        // @ts-ignore
        window.api.loadStates(value).then(r => setStateInfo(r?.data?.data))
            .catch(e => console.log(e));
        return value;
    }

    useEffect(() => {
        // @ts-ignore
        window.api.loadCountry().then(r => setCountryInfo(r?.data?.data))
            .catch(e => console.log(e));
    },[]);

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="organization-form">
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">Organization Information</h2>
                    <p className="text-sm text-muted-foreground">
                        Please provide your organization's details for registration.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="name"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem className="md:col-span-2">
                                <FormLabel>Organization Name</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="Enter organization name"
                                        {...field}
                                        data-testid="input-org-name"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="type"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Organization Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger data-testid="select-org-type">
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {organizationTypes.map((type) => (
                                            <SelectItem key={type.value} value={type.value}>
                                                {type.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="registrationNumber"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Registration Number</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="e.g., REG-12345"
                                        {...field}
                                        data-testid="input-reg-number"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="email"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                    <Input
                                        type="email"
                                        placeholder="organization@example.com"
                                        {...field}
                                        data-testid="input-org-email"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="phone"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                    <div className="flex items-center rounded-md border bg-background px-2">
                                        {/* Country selector */}
                                        <Controller
                                            // @ts-ignore
                                            name="countryCode"
                                            defaultValue="+1"
                                            render={({ field }) => (
                                                <Select onValueChange={(value) => {
                                                                field.onChange(value);
                                                                updateCountry(value);
                                                        }}
                                                        value={field.value}>
                                                    <SelectTrigger className="w-[110px] border-none px-1 focus:ring-0">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent className="max-h-[300px] overflow-y-auto">
                                                        {countryInfo.map((country) => (
                                                            <SelectItem
                                                                key={country.isoAlpha2}
                                                                value={country.isoAlpha2} >
                      <span className="flex items-center gap-2">
                        <span className="text-lg">{country.flag}</span>
                        <span className="text-sm">{country.dialingCode}</span>
                        <span className="text-muted-foreground text-sm">
                          {country.isoAlpha3}
                        </span>
                      </span>
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />

                                        <Separator orientation="vertical" className="mx-2 h-6" />

                                        {/* Phone number input */}
                                        <Controller
                                            // @ts-ignore
                                            name="phone"
                                            control={form.control}
                                            render={({ field }) => (
                                                <Input
                                                    {...field}
                                                    type="tel"
                                                    placeholder="555 123 4567"
                                                    className="border-none focus-visible:ring-0"
                                                    data-testid="input-org-phone"
                                                />
                                            )}
                                        />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="address"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem className="md:col-span-2">
                                <FormLabel>Street Address</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="123 Main Street"
                                        {...field}
                                        data-testid="input-org-address"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="city"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>City</FormLabel>
                                <FormControl>
                                    <Input placeholder="City" {...field} data-testid="input-org-city" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="state"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>State</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger data-testid="select-org-type">
                                            <SelectValue placeholder="Select state" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="max-h-[300px] overflow-y-auto">
                                        {stateInfo.map((state) => (
                                            <SelectItem key={state.code} value={state.name}>
                                                {state.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                            // <FormItem>
                            //     <FormLabel>State / Province</FormLabel>
                            //     <FormControl>
                            //         <Input placeholder="State" {...field} data-testid="input-org-state" />
                            //     </FormControl>
                            //     <FormMessage />
                            // </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="postalCode"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Postal Code</FormLabel>
                                <FormControl>
                                    <Input placeholder="12345" {...field} data-testid="input-org-postal" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="country"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Country</FormLabel>
                                <FormControl>
                                    <Input placeholder="Country" {...field} data-testid="input-org-country" readOnly={true} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="website"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem className="md:col-span-2">
                                <FormLabel>Website (Optional)</FormLabel>
                                <FormControl>
                                    <Input
                                        type="url"
                                        placeholder="https://www.example.com"
                                        {...field}
                                        data-testid="input-org-website"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="description"
                        // @ts-ignore
                        render={({ field }) => (
                            <FormItem className="md:col-span-2">
                                <FormLabel>Description (Optional)</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder="Brief description of your organization"
                                        className="resize-none"
                                        rows={3}
                                        {...field}
                                        data-testid="input-org-description"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="flex justify-between gap-4 pt-4">
                    {onBack && (
                        <Button type="button" variant="outline" onClick={onBack} data-testid="button-back">
                            Back
                        </Button>
                    )}
                    <Button type="submit" className="ml-auto" data-testid="button-next">
                        Continue
                    </Button>
                </div>
            </form>
        </Form>
    );
}
