import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileUpload } from "@/components/forms/FileUpload";
import { ArrowLeft, Award } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const birthCertificateSchema = z.object({
  childName: z.string().min(2, "Child's name must be at least 2 characters").max(100),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  placeOfBirth: z.string().min(2, "Place of birth is required").max(200),
  hospitalName: z.string().min(2, "Hospital/location name is required").max(200),
  fatherName: z.string().min(2, "Father's name must be at least 2 characters").max(100),
  motherName: z.string().min(2, "Mother's name must be at least 2 characters").max(100),
  fatherOccupation: z.string().max(100).optional(),
  motherOccupation: z.string().max(100).optional(),
  permanentAddress: z.string().min(10, "Address must be at least 10 characters").max(500),
  contactPhone: z.string().min(10, "Valid phone number is required").max(15),
  contactEmail: z.string().email("Valid email is required"),
  additionalInfo: z.string().max(500).optional(),
});

type BirthCertificateForm = z.infer<typeof birthCertificateSchema>;

const BirthCertificate = () => {
  const navigate = useNavigate();
  const [hospitalDoc, setHospitalDoc] = useState<File[]>([]);
  const [idProof, setIdProof] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BirthCertificateForm>({
    resolver: zodResolver(birthCertificateSchema),
  });

  const onSubmit = async (data: BirthCertificateForm) => {
    if (hospitalDoc.length === 0) {
      toast.error("Please upload hospital/birth certificate");
      return;
    }
    if (idProof.length === 0) {
      toast.error("Please upload parent ID proof");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Birth certificate application submitted successfully!");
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
            <Award className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-heading font-bold">Birth Certificate Application</h1>
              <p className="text-white/90">Fill in the details to apply for a birth certificate</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Child Information</CardTitle>
            <CardDescription>
              Please provide accurate information as it will appear on the certificate
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Child Details */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="childName">
                      Child's Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="childName"
                      placeholder="Enter full name"
                      {...register("childName")}
                    />
                    {errors.childName && (
                      <p className="text-sm text-destructive">{errors.childName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">
                      Date of Birth <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      {...register("dateOfBirth")}
                    />
                    {errors.dateOfBirth && (
                      <p className="text-sm text-destructive">{errors.dateOfBirth.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="placeOfBirth">
                      Place of Birth <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="placeOfBirth"
                      placeholder="City/Town"
                      {...register("placeOfBirth")}
                    />
                    {errors.placeOfBirth && (
                      <p className="text-sm text-destructive">{errors.placeOfBirth.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hospitalName">
                      Hospital/Location Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="hospitalName"
                      placeholder="Name of hospital or location"
                      {...register("hospitalName")}
                    />
                    {errors.hospitalName && (
                      <p className="text-sm text-destructive">{errors.hospitalName.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Parent Details */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Parent Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fatherName">
                      Father's Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="fatherName"
                      placeholder="Enter father's name"
                      {...register("fatherName")}
                    />
                    {errors.fatherName && (
                      <p className="text-sm text-destructive">{errors.fatherName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fatherOccupation">Father's Occupation</Label>
                    <Input
                      id="fatherOccupation"
                      placeholder="Occupation"
                      {...register("fatherOccupation")}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="motherName">
                      Mother's Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="motherName"
                      placeholder="Enter mother's name"
                      {...register("motherName")}
                    />
                    {errors.motherName && (
                      <p className="text-sm text-destructive">{errors.motherName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="motherOccupation">Mother's Occupation</Label>
                    <Input
                      id="motherOccupation"
                      placeholder="Occupation"
                      {...register("motherOccupation")}
                    />
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Contact Information</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="permanentAddress">
                    Permanent Address <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="permanentAddress"
                    placeholder="Enter complete address"
                    rows={3}
                    {...register("permanentAddress")}
                  />
                  {errors.permanentAddress && (
                    <p className="text-sm text-destructive">{errors.permanentAddress.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">
                      Contact Phone <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      {...register("contactPhone")}
                    />
                    {errors.contactPhone && (
                      <p className="text-sm text-destructive">{errors.contactPhone.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">
                      Email Address <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="your.email@example.com"
                      {...register("contactEmail")}
                    />
                    {errors.contactEmail && (
                      <p className="text-sm text-destructive">{errors.contactEmail.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Document Upload */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Supporting Documents</h3>
                
                <FileUpload
                  label="Hospital/Birth Certificate"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={setHospitalDoc}
                  required
                />

                <FileUpload
                  label="Parent ID Proof (Passport/Driver's License)"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  onChange={setIdProof}
                  required
                />
              </div>

              {/* Additional Information */}
              <div className="space-y-2">
                <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
                <Textarea
                  id="additionalInfo"
                  placeholder="Any additional details you'd like to provide"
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

export default BirthCertificate;
