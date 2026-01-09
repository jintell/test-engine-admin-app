import { useState, useCallback } from "react";
import StepIndicator, { type Step } from "./StepIndicator";
import OrganizationForm, { type OrganizationData } from "./OrganizationForm";
import RepresentativeForm, { type RepresentativeData } from "./RepresentativeForm";
import ProgramPreferencesForm, { type ProgramPreferencesData } from "./ProgramPreferencesForm";
import DocumentUploadForm, { type DocumentUploadData } from "./DocumentUploadForm";
import ReviewForm from "./ReviewForm";
import SuccessScreen from "./SuccessScreen";
import { Card, CardContent } from "@/components/ui/card";
import type {TenantRequest} from "../../../../app/lib/model.js";

const steps: Step[] = [
    { id: 1, title: "Organization", description: "Basic information" },
    { id: 2, title: "Representative", description: "Contact person" },
    { id: 3, title: "Programs", description: "Select programs" },
    { id: 4, title: "Documents", description: "Upload files" },
    { id: 5, title: "Review", description: "Confirm details" },
];

interface FormData {
    organization?: OrganizationData;
    representative?: RepresentativeData;
    program?: ProgramPreferencesData;
    documents?: DocumentUploadData;
}

export default function OnboardingWizard() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<FormData>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [referenceNumber, setReferenceNumber] = useState("");

    const handleOrganizationSubmit = useCallback((data: OrganizationData) => {
        setFormData((prev) => ({ ...prev, organization: data }));
        setCurrentStep(2);
    }, []);

    const handleRepresentativeSubmit = useCallback((data: RepresentativeData) => {
        setFormData((prev) => ({ ...prev, representative: data }));
        setCurrentStep(3);
    }, []);

    const handleProgramSubmit = useCallback((data: ProgramPreferencesData) => {
        setFormData((prev) => ({ ...prev, program: data }));
        setCurrentStep(4);
    }, []);

    const handleDocumentSubmit = useCallback((data: DocumentUploadData) => {
        setFormData((prev) => ({ ...prev, documents: data }));
        setCurrentStep(5);
    }, []);

    const handleFinalSubmit = useCallback(() => {
        setIsSubmitting(true);
        // todo: remove mock functionality - simulate API call
        const refNum = `ORG-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        const tenantInfo: TenantRequest = {
            name: formData.organization?.name ?? "",
            schema: formData.organization?.name ?? "",
            serverJwk: '',
            logo: '',
            refNumber: refNum,
            organizationData: {
                info: buildInfo(formData, refNum),
                representative: buildRepresentative(formData),
                programPreference: buildPrograms(formData),
                documents: buildDocuments(formData),
            }
        }
        console.log("OEG:", tenantInfo);
        window.api.addNewTenant(tenantInfo).then((res) => {console.log(res.data);});
        setTimeout(() => {
            setReferenceNumber(refNum);
            setIsSubmitting(false);
            setIsComplete(true);
            console.log("Form submitted:", formData);
        }, 2000);
    }, [formData]);

    const handleBack = useCallback(() => {
        setCurrentStep((prev) => Math.max(1, prev - 1));
    }, []);

    const handleEditStep = useCallback((step: number) => {
        setCurrentStep(step);
    }, []);

    const handleStepClick = useCallback(
        (step: number) => {
            if (step < currentStep) {
                setCurrentStep(step);
            }
        },
        [currentStep]
    );

    const handleDashboard = useCallback(() => {
        console.log("Navigate to dashboard");
    }, []);

    const buildInfo = (data: any, regNumber: string) => {
        return {
            name: data.organization?.name,
            description: data.organization?.description,
            type: data.organization?.type,
            regNumber: regNumber,
            email: data.organization?.email,
            phone: data.representative?.phone,
            website: data.organization?.website,
            address: {
                street: data.organization?.address,
                city: data.organization?.city,
                state: data.organization?.state,
                zip: data.organization?.postalCode,
                country: data.organization?.country,
            }
        };
    }

    const buildRepresentative = (data: any) => {
        return {
            title: data.representative?.title,
            role: data.representative?.role,
            firstName: data.representative?.firstName,
            lastName: data.representative?.lastName,
            email: data.representative?.email,
            phone: data.representative?.phone,
            department: data.representative?.department,
            primaryContact: data.representative?.isPrimaryContact ?? false,
            authorizedSignatory: data.representative?.canSignDocuments ?? false,
        }
    }

    const buildPrograms = (data: any) => {
        return {
            generalCertification: data.program?.programs["general-cert"] ?? false,
            advanceCertification: data.program?.programs["advanced-cert"] ?? false,
            specialistCertification: data.program?.programs["specialist"] ?? false,
            professionalCertification: data.program?.programs["professional"] ?? false,
            skillsAssessment: data.program?.programs["assessment"] ?? false,
            specialAccommodation: data.program?.specialAccommodations,
            estimatedCandidates: data.program?.estimatedCandidates,
            preferredPeriod: data.program?.preferredStartDate,
            preferredExamFormat: data.program?.examFormat,
            accommodationDetails: data.program?.accommodationDetails,
        }
    }

    const buildDocuments = (data: any) => {
        return {
            regCertificate: data.documents?.files["registration-cert"],
            taxCertificate: data.documents?.files["tax-id"],
            authorizationLetter: data.documents?.files["authorization-letter"],
            additionalDocuments: data.documents?.files["additional"],
        }
    }

    if (isComplete) {
        return (
            <div className="min-h-screen bg-background">
                <div className="max-w-4xl mx-auto px-6 py-12">
                    <SuccessScreen
                        referenceNumber={referenceNumber}
                        email={formData.organization?.email}
                        onDashboard={handleDashboard}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background" data-testid="onboarding-wizard">
            <div className="max-w-4xl mx-auto px-6 py-8">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-semibold mb-2">Organization Registration</h1>
                    <p className="text-muted-foreground">
                        Complete the steps below to register your organization for the examination program.
                    </p>
                </div>

                <div className="mb-8">
                    <StepIndicator
                        steps={steps}
                        currentStep={currentStep}
                        onStepClick={handleStepClick}
                    />
                </div>

                <Card>
                    <CardContent className="p-6 md:p-8">
                        {currentStep === 1 && (
                            <OrganizationForm
                                defaultValues={formData.organization}
                                onSubmit={handleOrganizationSubmit}
                            />
                        )}

                        {currentStep === 2 && (
                            <RepresentativeForm
                                defaultValues={formData.representative}
                                onSubmit={handleRepresentativeSubmit}
                                onBack={handleBack}
                            />
                        )}

                        {currentStep === 3 && (
                            <ProgramPreferencesForm
                                defaultValues={formData.program}
                                onSubmit={handleProgramSubmit}
                                onBack={handleBack}
                            />
                        )}

                        {currentStep === 4 && (
                            <DocumentUploadForm onSubmit={handleDocumentSubmit} onBack={handleBack} />
                        )}

                        {currentStep === 5 && (
                            <ReviewForm
                                organizationData={formData.organization}
                                representativeData={formData.representative}
                                programData={formData.program}
                                documentData={formData.documents}
                                onEdit={handleEditStep}
                                onSubmit={handleFinalSubmit}
                                onBack={handleBack}
                                isSubmitting={isSubmitting}
                            />
                        )}
                    </CardContent>
                </Card>

                <p className="text-center text-sm text-muted-foreground mt-6">
                    Need assistance?{" "}
                    <a href="#" className="text-primary hover:underline" data-testid="link-help">
                        Contact our support team
                    </a>
                </p>
            </div>
        </div>
    );
}
