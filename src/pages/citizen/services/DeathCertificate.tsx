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
import { ArrowLeft, FileText } from "lucide-react";
import { toast } from "sonner";

const deathCertificateSchema = z.object({
  deceasedName: z.string().min(2, "Name must be at least 2 characters").max(100),
  dateOfDeath: z.string().min(1, "Date of death is required"),
  placeOfDeath: z.string().min(2, "Place of death is required").max(200),
  ageAtDeath: z.string().min(1, "Age is required"),
  causeOfDeath: z.string().min(5, "Cause of death is required").max(500),
  informantName: z.string().min(2, "Informant name is required").max(100),
  informantRelation: z.string().min(1, "Relationship is required"),
  informantPhone: z.string().min(10, "Valid phone number is required").max(15),
  informantEmail: z.string().email("Valid email is required"),
  informantAddress: z.string().min(10, "Address must be at least 10 characters").max(500),
  additionalInfo: z.string().max(500).optional(),
});

type DeathCertificateForm = z.infer<typeof deathCertificateSchema>;

const DeathCertificate = () => {
  const navigate = useNavigate();
  const [medicalDoc, setMedicalDoc] = useState<File[]>([]);
  const [idProof, setIdProof] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DeathCertificateForm>({
    resolver: zodResolver(deathCertificateSchema),
  });

  const onSubmit = async (data: DeathCertificateForm) => {
    if (medicalDoc.length === 0) {
      toast.error("Please upload medical/death certificate");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Death certificate application submitted successfully!");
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
            <FileText className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-heading font-bold">Death Certificate Application</h1>
              <p className="text-white/90">Fill in the details to apply for a death certificate</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Deceased Information</CardTitle>
            <CardDescription>
              Please provide accurate information for the death certificate
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deceasedName">
                      Full Name of Deceased <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="deceasedName"
                      placeholder="Enter full name"
                      {...register("deceasedName")}
                    />
                    {errors.deceasedName && (
                      <p className="text-sm text-destructive">{errors.deceasedName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ageAtDeath">
                      Age at Death <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="ageAtDeath"
                      type="number"
                      placeholder="Age in years"
                      {...register("ageAtDeath")}
                    />
                    {errors.ageAtDeath && (
                      <p className="text-sm text-destructive">{errors.ageAtDeath.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfDeath">
                      Date of Death <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="dateOfDeath"
                      type="date"
                      {...register("dateOfDeath")}
                    />
                    {errors.dateOfDeath && (
                      <p className="text-sm text-destructive">{errors.dateOfDeath.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="placeOfDeath">
                      Place of Death <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="placeOfDeath"
                      placeholder="Hospital/Location"
                      {...register("placeOfDeath")}
                    />
                    {errors.placeOfDeath && (
                      <p className="text-sm text-destructive">{errors.placeOfDeath.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="causeOfDeath">
                    Cause of Death <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="causeOfDeath"
                    placeholder="Brief description of cause of death"
                    rows={3}
                    {...register("causeOfDeath")}
                  />
                  {errors.causeOfDeath && (
                    <p className="text-sm text-destructive">{errors.causeOfDeath.message}</p>
                  )}
                </div>
              </div>

              {/* Informant Details */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Informant Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="informantName">
                      Informant Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="informantName"
                      placeholder="Your full name"
                      {...register("informantName")}
                    />
                    {errors.informantName && (
                      <p className="text-sm text-destructive">{errors.informantName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="informantRelation">
                      Relationship to Deceased <span className="text-destructive">*</span>
                    </Label>
                    <Select onValueChange={(value) => setValue("informantRelation", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select relationship" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spouse">Spouse</SelectItem>
                        <SelectItem value="child">Son/Daughter</SelectItem>
                        <SelectItem value="parent">Parent</SelectItem>
                        <SelectItem value="sibling">Sibling</SelectItem>
                        <SelectItem value="relative">Other Relative</SelectItem>
                        <SelectItem value="legal">Legal Representative</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.informantRelation && (
                      <p className="text-sm text-destructive">{errors.informantRelation.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="informantAddress">
                    Address <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="informantAddress"
                    placeholder="Enter complete address"
                    rows={2}
                    {...register("informantAddress")}
                  />
                  {errors.informantAddress && (
                    <p className="text-sm text-destructive">{errors.informantAddress.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="informantPhone">
                      Contact Phone <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="informantPhone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      {...register("informantPhone")}
                    />
                    {errors.informantPhone && (
                      <p className="text-sm text-destructive">{errors.informantPhone.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="informantEmail">
                      Email Address <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="informantEmail"
                      type="email"
                      placeholder="your.email@example.com"
                      {...register("informantEmail")}
                    />
                    {errors.informantEmail && (
                      <p className="text-sm text-destructive">{errors.informantEmail.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Document Upload */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Supporting Documents</h3>
                
                <FileUpload
                  label="Medical/Death Certificate from Hospital"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={setMedicalDoc}
                  required
                />

                <FileUpload
                  label="Informant ID Proof"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={setIdProof}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
                <Textarea
                  id="additionalInfo"
                  placeholder="Any additional details"
                  rows={3}
                  {...register("additionalInfo")}
                />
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
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DeathCertificate;
