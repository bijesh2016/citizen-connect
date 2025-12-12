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
import { ArrowLeft, MapPin } from "lucide-react";
import { toast } from "sonner";

const landInquirySchema = z.object({
  applicantName: z.string().min(2).max(100),
  phone: z.string().min(10).max(15),
  email: z.string().email(),
  inquiryType: z.string().min(1, "Please select inquiry type"),
  landLocation: z.string().min(5, "Location is required").max(500),
  surveyNumber: z.string().max(50).optional(),
  plotNumber: z.string().max(50).optional(),
  area: z.string().max(50).optional(),
  inquiryPurpose: z.string().min(20, "Please provide detailed purpose").max(1000),
  additionalInfo: z.string().max(500).optional(),
});

type LandInquiryForm = z.infer<typeof landInquirySchema>;

const LandInquiry = () => {
  const navigate = useNavigate();
  const [ownershipDocs, setOwnershipDocs] = useState<File[]>([]);
  const [mapDocs, setMapDocs] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<LandInquiryForm>({
    resolver: zodResolver(landInquirySchema),
  });

  const onSubmit = async (data: LandInquiryForm) => {
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Land inquiry submitted successfully!");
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
            <MapPin className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-heading font-bold">Land Inquiry</h1>
              <p className="text-white/90">Submit inquiry about land records and property</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Land Inquiry Details</CardTitle>
            <CardDescription>
              Provide information about the land you're inquiring about
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Applicant Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Applicant Information</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="applicantName">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input id="applicantName" placeholder="Enter your full name" {...register("applicantName")} />
                  {errors.applicantName && <p className="text-sm text-destructive">{errors.applicantName.message}</p>}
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

              {/* Land Information */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Land Details</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="inquiryType">
                    Type of Inquiry <span className="text-destructive">*</span>
                  </Label>
                  <Select onValueChange={(value) => setValue("inquiryType", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select inquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ownership">Ownership Verification</SelectItem>
                      <SelectItem value="records">Land Records Request</SelectItem>
                      <SelectItem value="boundaries">Boundary Information</SelectItem>
                      <SelectItem value="valuation">Property Valuation</SelectItem>
                      <SelectItem value="mutation">Mutation Request</SelectItem>
                      <SelectItem value="encumbrance">Encumbrance Certificate</SelectItem>
                      <SelectItem value="conversion">Land Use Conversion</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.inquiryType && <p className="text-sm text-destructive">{errors.inquiryType.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="landLocation">
                    Land Location <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="landLocation"
                    rows={3}
                    placeholder="Provide complete address with landmarks"
                    {...register("landLocation")}
                  />
                  {errors.landLocation && <p className="text-sm text-destructive">{errors.landLocation.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="surveyNumber">Survey Number</Label>
                    <Input id="surveyNumber" placeholder="e.g., 123/4" {...register("surveyNumber")} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="plotNumber">Plot Number</Label>
                    <Input id="plotNumber" placeholder="e.g., A-45" {...register("plotNumber")} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="area">Area (sq.ft/acres)</Label>
                    <Input id="area" placeholder="e.g., 1200 sq.ft" {...register("area")} />
                  </div>
                </div>
              </div>

              {/* Purpose */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Inquiry Purpose</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="inquiryPurpose">
                    Detailed Purpose <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="inquiryPurpose"
                    rows={4}
                    placeholder="Please explain why you need this land information and what you plan to do with it"
                    {...register("inquiryPurpose")}
                  />
                  {errors.inquiryPurpose && <p className="text-sm text-destructive">{errors.inquiryPurpose.message}</p>}
                  <p className="text-xs text-muted-foreground">Minimum 20 characters required</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
                  <Textarea
                    id="additionalInfo"
                    rows={3}
                    placeholder="Any other relevant details"
                    {...register("additionalInfo")}
                  />
                </div>
              </div>

              {/* Documents */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Supporting Documents (Optional)</h3>
                
                <FileUpload
                  label="Ownership Documents (if available)"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  onChange={setOwnershipDocs}
                />

                <FileUpload
                  label="Property Maps/Sketches (if available)"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  onChange={setMapDocs}
                />
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Processing Time:</strong> Land inquiries typically take 7-14 working days to process. 
                  You will receive updates via email and can track the status through your dashboard.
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
                  {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LandInquiry;
