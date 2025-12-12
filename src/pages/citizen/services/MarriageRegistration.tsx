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
import { FileUpload } from "@/components/forms/FileUpload";
import { ArrowLeft, Heart } from "lucide-react";
import { toast } from "sonner";

const marriageSchema = z.object({
  brideName: z.string().min(2).max(100),
  brideAge: z.string().min(1),
  brideFatherName: z.string().min(2).max(100),
  groomName: z.string().min(2).max(100),
  groomAge: z.string().min(1),
  groomFatherName: z.string().min(2).max(100),
  dateOfMarriage: z.string().min(1, "Date is required"),
  placeOfMarriage: z.string().min(2).max(200),
  witness1Name: z.string().min(2).max(100),
  witness1Contact: z.string().min(10).max(15),
  witness2Name: z.string().min(2).max(100),
  witness2Contact: z.string().min(10).max(15),
  applicantPhone: z.string().min(10).max(15),
  applicantEmail: z.string().email(),
  address: z.string().min(10).max(500),
});

type MarriageForm = z.infer<typeof marriageSchema>;

const MarriageRegistration = () => {
  const navigate = useNavigate();
  const [photos, setPhotos] = useState<File[]>([]);
  const [idProofs, setIdProofs] = useState<File[]>([]);
  const [marriageProof, setMarriageProof] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<MarriageForm>({
    resolver: zodResolver(marriageSchema),
  });

  const onSubmit = async (data: MarriageForm) => {
    if (photos.length === 0 || idProofs.length === 0) {
      toast.error("Please upload all required documents");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Marriage registration submitted successfully!");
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
            <Heart className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-heading font-bold">Marriage Registration</h1>
              <p className="text-white/90">Register your marriage officially</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Marriage Details</CardTitle>
            <CardDescription>
              Please provide accurate information for marriage registration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Bride Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Bride Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="brideName">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input id="brideName" placeholder="Bride's full name" {...register("brideName")} />
                    {errors.brideName && <p className="text-sm text-destructive">{errors.brideName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brideAge">
                      Age <span className="text-destructive">*</span>
                    </Label>
                    <Input id="brideAge" type="number" {...register("brideAge")} />
                    {errors.brideAge && <p className="text-sm text-destructive">{errors.brideAge.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="brideFatherName">
                    Father's Name <span className="text-destructive">*</span>
                  </Label>
                  <Input id="brideFatherName" {...register("brideFatherName")} />
                  {errors.brideFatherName && <p className="text-sm text-destructive">{errors.brideFatherName.message}</p>}
                </div>
              </div>

              {/* Groom Information */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Groom Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="groomName">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input id="groomName" placeholder="Groom's full name" {...register("groomName")} />
                    {errors.groomName && <p className="text-sm text-destructive">{errors.groomName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="groomAge">
                      Age <span className="text-destructive">*</span>
                    </Label>
                    <Input id="groomAge" type="number" {...register("groomAge")} />
                    {errors.groomAge && <p className="text-sm text-destructive">{errors.groomAge.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="groomFatherName">
                    Father's Name <span className="text-destructive">*</span>
                  </Label>
                  <Input id="groomFatherName" {...register("groomFatherName")} />
                  {errors.groomFatherName && <p className="text-sm text-destructive">{errors.groomFatherName.message}</p>}
                </div>
              </div>

              {/* Marriage Details */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Marriage Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfMarriage">
                      Date of Marriage <span className="text-destructive">*</span>
                    </Label>
                    <Input id="dateOfMarriage" type="date" {...register("dateOfMarriage")} />
                    {errors.dateOfMarriage && <p className="text-sm text-destructive">{errors.dateOfMarriage.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="placeOfMarriage">
                      Place of Marriage <span className="text-destructive">*</span>
                    </Label>
                    <Input id="placeOfMarriage" placeholder="Venue/Location" {...register("placeOfMarriage")} />
                    {errors.placeOfMarriage && <p className="text-sm text-destructive">{errors.placeOfMarriage.message}</p>}
                  </div>
                </div>
              </div>

              {/* Witness Information */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Witness Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Witness 1 Name <span className="text-destructive">*</span></Label>
                    <Input {...register("witness1Name")} />
                    {errors.witness1Name && <p className="text-sm text-destructive">{errors.witness1Name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label>Witness 1 Contact <span className="text-destructive">*</span></Label>
                    <Input type="tel" {...register("witness1Contact")} />
                    {errors.witness1Contact && <p className="text-sm text-destructive">{errors.witness1Contact.message}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Witness 2 Name <span className="text-destructive">*</span></Label>
                    <Input {...register("witness2Name")} />
                    {errors.witness2Name && <p className="text-sm text-destructive">{errors.witness2Name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label>Witness 2 Contact <span className="text-destructive">*</span></Label>
                    <Input type="tel" {...register("witness2Contact")} />
                    {errors.witness2Contact && <p className="text-sm text-destructive">{errors.witness2Contact.message}</p>}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Contact Information</h3>
                <div className="space-y-2">
                  <Label htmlFor="address">Address <span className="text-destructive">*</span></Label>
                  <Textarea id="address" rows={2} {...register("address")} />
                  {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="applicantPhone">Phone <span className="text-destructive">*</span></Label>
                    <Input id="applicantPhone" type="tel" {...register("applicantPhone")} />
                    {errors.applicantPhone && <p className="text-sm text-destructive">{errors.applicantPhone.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="applicantEmail">Email <span className="text-destructive">*</span></Label>
                    <Input id="applicantEmail" type="email" {...register("applicantEmail")} />
                    {errors.applicantEmail && <p className="text-sm text-destructive">{errors.applicantEmail.message}</p>}
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Supporting Documents</h3>
                <FileUpload label="Marriage Photos" multiple accept=".jpg,.jpeg,.png" onChange={setPhotos} required />
                <FileUpload label="ID Proofs (Both Partners)" multiple onChange={setIdProofs} required />
                <FileUpload label="Marriage Proof (Invitation/Certificate)" onChange={setMarriageProof} />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="outline" onClick={() => navigate("/citizen/dashboard")} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} className="flex-1">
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

export default MarriageRegistration;
