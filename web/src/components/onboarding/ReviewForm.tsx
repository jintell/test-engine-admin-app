import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Edit2, FileText, CheckCircle2 } from "lucide-react";
import type { OrganizationData } from "./OrganizationForm";
import type { RepresentativeData } from "./RepresentativeForm";
import type { ProgramPreferencesData } from "./ProgramPreferencesForm";
import type { DocumentUploadData } from "./DocumentUploadForm";

interface ReviewFormProps {
  organizationData?: OrganizationData;
  representativeData?: RepresentativeData;
  programData?: ProgramPreferencesData;
  documentData?: DocumentUploadData;
  onEdit: (step: number) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting?: boolean;
}

const organizationTypeLabels: Record<string, string> = {
  school: "School / Educational Institution",
  university: "University / College",
  corporate: "Corporate / Business",
  government: "Government Agency",
  nonprofit: "Non-Profit Organization",
  other: "Other",
};

const titleLabels: Record<string, string> = {
  mr: "Mr.",
  ms: "Ms.",
  mrs: "Mrs.",
  dr: "Dr.",
  prof: "Prof.",
};

const roleLabels: Record<string, string> = {
  admin: "Administrator",
  director: "Director",
  manager: "Program Manager",
  coordinator: "Exam Coordinator",
  other: "Other",
};

const programLabels: Record<string, string> = {
  "general-cert": "General Certification Exam",
  "advanced-cert": "Advanced Certification",
  specialist: "Specialist Certification",
  professional: "Professional License Exam",
  assessment: "Skills Assessment",
};

const formatLabels: Record<string, string> = {
  "online-proctored": "Online Proctored",
  "in-person": "In-Person at Testing Center",
  hybrid: "Hybrid (Both Options)",
  "paper-based": "Paper-Based",
};

const dateLabels: Record<string, string> = {
  "q1-2025": "Q1 2025 (Jan - Mar)",
  "q2-2025": "Q2 2025 (Apr - Jun)",
  "q3-2025": "Q3 2025 (Jul - Sep)",
  "q4-2025": "Q4 2025 (Oct - Dec)",
};

export default function ReviewForm({
  organizationData,
  representativeData,
  programData,
  documentData,
  onEdit,
  onSubmit,
  onBack,
  isSubmitting,
}: ReviewFormProps) {
  const InfoRow = ({ label, value }: { label: string; value?: string }) => (
    <div className="flex flex-col sm:flex-row sm:justify-between py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value || "-"}</span>
    </div>
  );

  return (
    <div className="space-y-6" data-testid="review-form">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Review Your Application</h2>
        <p className="text-sm text-muted-foreground">
          Please review all information before submitting. Click the edit button to make changes.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
          <CardTitle className="text-base">Organization Information</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(1)}
            data-testid="button-edit-organization"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            Edit
          </Button>
        </CardHeader>
        <CardContent className="space-y-1">
          <InfoRow label="Organization Name" value={organizationData?.name} />
          <InfoRow
            label="Type"
            value={organizationData?.type ? organizationTypeLabels[organizationData.type] : undefined}
          />
          <InfoRow label="Registration Number" value={organizationData?.registrationNumber} />
          <Separator className="my-2" />
          <InfoRow label="Email" value={organizationData?.email} />
          <InfoRow label="Phone" value={organizationData?.phone} />
          <InfoRow label="Website" value={organizationData?.website || "Not provided"} />
          <Separator className="my-2" />
          <InfoRow label="Address" value={organizationData?.address} />
          <InfoRow
            label="City, State"
            value={
              organizationData?.city && organizationData?.state
                ? `${organizationData.city}, ${organizationData.state}`
                : undefined
            }
          />
          <InfoRow
            label="Postal Code, Country"
            value={
              organizationData?.postalCode && organizationData?.country
                ? `${organizationData.postalCode}, ${organizationData.country}`
                : undefined
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
          <CardTitle className="text-base">Representative Information</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(2)}
            data-testid="button-edit-representative"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            Edit
          </Button>
        </CardHeader>
        <CardContent className="space-y-1">
          <InfoRow
            label="Name"
            value={
              representativeData?.firstName && representativeData?.lastName
                ? `${titleLabels[representativeData.title] || ""} ${representativeData.firstName} ${representativeData.lastName}`
                : undefined
            }
          />
          <InfoRow
            label="Role"
            value={representativeData?.role ? roleLabels[representativeData.role] : undefined}
          />
          <InfoRow label="Department" value={representativeData?.department || "Not specified"} />
          <Separator className="my-2" />
          <InfoRow label="Email" value={representativeData?.email} />
          <InfoRow label="Phone" value={representativeData?.phone} />
          <Separator className="my-2" />
          <div className="flex flex-wrap gap-2 py-2">
            {representativeData?.isPrimaryContact && (
              <Badge variant="secondary">Primary Contact</Badge>
            )}
            {representativeData?.canSignDocuments && (
              <Badge variant="secondary">Authorized Signer</Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
          <CardTitle className="text-base">Program Preferences</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(3)}
            data-testid="button-edit-programs"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            Edit
          </Button>
        </CardHeader>
        <CardContent className="space-y-1">
          <div className="py-2">
            <span className="text-sm text-muted-foreground block mb-2">Selected Programs</span>
            <div className="flex flex-wrap gap-2">
              {programData?.programs.map((program) => (
                <Badge key={program} variant="outline">
                  {programLabels[program]}
                </Badge>
              ))}
            </div>
          </div>
          <Separator className="my-2" />
          <InfoRow label="Estimated Candidates" value={programData?.estimatedCandidates} />
          <InfoRow
            label="Preferred Start Date"
            value={
              programData?.preferredStartDate
                ? dateLabels[programData.preferredStartDate]
                : undefined
            }
          />
          <InfoRow
            label="Exam Format"
            value={programData?.examFormat ? formatLabels[programData.examFormat] : undefined}
          />
          {programData?.specialAccommodations && (
            <>
              <Separator className="my-2" />
              <InfoRow label="Special Accommodations" value="Required" />
              <InfoRow label="Details" value={programData.accommodationDetails || "Not specified"} />
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
          <CardTitle className="text-base">Uploaded Documents</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(4)}
            data-testid="button-edit-documents"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            Edit
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {documentData?.files.map((file) => (
              <div key={file.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm flex-1 truncate">{file.name}</span>
                <CheckCircle2 className="w-4 h-4 text-primary" />
              </div>
            ))}
            {(!documentData?.files || documentData.files.length === 0) && (
              <p className="text-sm text-muted-foreground">No documents uploaded</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">
            By submitting this application, you confirm that all information provided is accurate
            and complete. Your application will be reviewed within 3-5 business days.
          </p>
        </CardContent>
      </Card>

      <div className="flex justify-between gap-4 pt-4">
        <Button type="button" variant="outline" onClick={onBack} data-testid="button-back">
          Back
        </Button>
        <Button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          data-testid="button-submit"
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </Button>
      </div>
    </div>
  );
}
