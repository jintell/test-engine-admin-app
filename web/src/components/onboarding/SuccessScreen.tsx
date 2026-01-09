import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Mail, Clock, FileText, ArrowRight } from "lucide-react";

interface SuccessScreenProps {
  referenceNumber: string;
  email?: string;
  onDashboard?: () => void;
}

const nextSteps = [
  {
    icon: Mail,
    title: "Check Your Email",
    description: "A confirmation email has been sent with your application details.",
  },
  {
    icon: Clock,
    title: "Application Review",
    description: "Our team will review your application within 3-5 business days.",
  },
  {
    icon: FileText,
    title: "Document Verification",
    description: "We may contact you if additional documentation is required.",
  },
];

export default function SuccessScreen({
  referenceNumber,
  email,
  onDashboard,
}: SuccessScreenProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-8" data-testid="success-screen">
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
        <CheckCircle2 className="w-10 h-10 text-primary" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Application Submitted Successfully</h1>
        <p className="text-muted-foreground max-w-md">
          Thank you for registering your organization. Your application has been received and is
          being processed.
        </p>
      </div>

      <Card className="w-full max-w-sm">
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground mb-1">Reference Number</p>
          <p
            className="text-2xl font-mono font-semibold tracking-wider"
            data-testid="text-reference-number"
          >
            {referenceNumber}
          </p>
          {email && (
            <p className="text-sm text-muted-foreground mt-3">
              Confirmation sent to: <span className="font-medium">{email}</span>
            </p>
          )}
        </CardContent>
      </Card>

      <div className="w-full max-w-lg space-y-4">
        <h2 className="text-lg font-semibold">What Happens Next?</h2>
        <div className="space-y-3">
          {nextSteps.map((step, index) => (
            <Card key={index}>
              <CardContent className="flex items-start gap-4 p-4">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  <step.icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="text-left">
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {onDashboard && (
        <Button onClick={onDashboard} size="lg" data-testid="button-dashboard">
          Go to Dashboard
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      )}

      <p className="text-sm text-muted-foreground">
        Need help?{" "}
        <a href="#" className="text-primary hover:underline" data-testid="link-support">
          Contact Support
        </a>
      </p>
    </div>
  );
}
