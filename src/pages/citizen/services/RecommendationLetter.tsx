import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileUpload } from "@/components/forms/FileUpload";
import { ArrowLeft, FileCheck } from "lucide-react";
import { toast } from "sonner";

const recommendationSchema = z.object({
  fullName: z.string().min(2).max(100),
  dateOfBirth: z.string().min(1),
  address: z.string().min(10).max(500),
  phone: z.string().min(10).max(15),
  email: z.string().email(),
  purpose: z.string().min(1, "Purpose is required"),
  purposeDetails: z.string().min(20, "Please provide detailed purpose").max(1000),
  institution: z.string().max(200).optional(),
});

type RecommendationForm = z.infer<typeof recommendationSchema>;

const RecommendationLetter = () => {
  const navigate = useNavigate();
  const [idProof, setIdProof] = useState<File[]>([]);
  const [supportingDocs, setSupportingDocs] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<RecommendationForm>({
    resolver: zodResolver(recommendationSchema),
  });

  const onSubmit = async (data: RecommendationForm) => {
    if (idProof.length === 0) {
      toast.error("Please upload ID proof");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Recommendation letter request submitted successfully!");
      navigate("/citizen/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-primary text-white py-6 px-6">
        <div className="max-w-4xl mx-auto">
          <Link to="/citizen/dashboard">
            <Button variant="ghost" className="text-white hover:bg-white/10 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <FileCheck className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-heading font-bold">Recommendation Letter Request</h1>
              <p className="text-white/90">Apply for a municipal recommendation letter</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Applicant Information</CardTitle>
            <CardDescription>
              Provide your details and the purpose for the recommendation letter
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input id="fullName" placeholder="Enter your full name" {...register("fullName")} />
                  {errors.fullName && <p className="text-sm text-destructive">{errors.fullName.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">
                    Date of Birth <span className="text-destructive">*</span>
                  </Label>
                  <Input id="dateOfBirth" type="date" {...register("dateOfBirth")} />
                  {errors.dateOfBirth && <p className="text-sm text-destructive">{errors.dateOfBirth.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">
                    Residential Address <span className="text-destructive">*</span>
                  </Label>
                  <Textarea id="address" rows={3} placeholder="Enter complete address" {...register("address")} />
                  {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" {...register("phone")} />
                    {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">
                      Email Address <span className="text-destructive">*</span>
                    </Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" {...register("email")} />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Purpose of Recommendation</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="purpose">
                    Purpose Category <span className="text-destructive">*</span>
                  </Label>
                  <Select onValueChange={(value) => setValue("purpose", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="education">Educational Purpose</SelectItem>
                      <SelectItem value="employment">Employment</SelectItem>
                      <SelectItem value="visa">Visa Application</SelectItem>
                      <SelectItem value="scholarship">Scholarship</SelectItem>
                      <SelectItem value="loan">Loan Application</SelectItem>
                      <SelectItem value="character">Character Certificate</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.purpose && <p className="text-sm text-destructive">{errors.purpose.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="purposeDetails">
                    Detailed Purpose <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="purposeDetails"
                    rows={4}
                    placeholder="Please provide detailed information about why you need this recommendation letter"
                    {...register("purposeDetails")}
                  />
                  {errors.purposeDetails && <p className="text-sm text-destructive">{errors.purposeDetails.message}</p>}
                  <p className="text-xs text-muted-foreground">Minimum 20 characters required</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="institution">Institution/Organization Name (if applicable)</Label>
                  <Input
                    id="institution"
                    placeholder="Name of institution where letter will be submitted"
                    {...register("institution")}
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Supporting Documents</h3>
                
                <FileUpload
                  label="ID Proof (Passport/Driver's License/National ID)"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={setIdProof}
                  required
                />

                <FileUpload
                  label="Supporting Documents (Optional)"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  onChange={setSupportingDocs}
                />
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> The recommendation letter will be issued within 5-7 working days after verification. 
                  You will be notified via email once it's ready for collection or download.
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/citizen/dashboard")}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} className="flex-1">
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RecommendationLetter;
