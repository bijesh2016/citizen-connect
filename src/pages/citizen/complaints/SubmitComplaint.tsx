import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FileUpload } from "@/components/forms/FileUpload";
import { ArrowLeft, Send, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const complaintSchema = z.object({
  category: z.string().min(1, "Please select a category"),
  ward: z.string().min(1, "Please select your ward/area"),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  subject: z.string().min(5, "Subject must be at least 5 characters").max(100, "Subject must be less than 100 characters"),
  description: z.string().min(20, "Description must be at least 20 characters").max(1000, "Description must be less than 1000 characters"),
  address: z.string().min(10, "Please provide a detailed address"),
});

type ComplaintFormData = z.infer<typeof complaintSchema>;

const categories = [
  { value: "road", label: "Road" },
  { value: "water", label: "Water Supply" },
  { value: "electricity", label: "Electricity" },
  { value: "waste", label: "Waste Management" },
  { value: "streetlights", label: "Street Lights" },
  { value: "drainage", label: "Drainage" },
  { value: "other", label: "Other" },
];

const wards = [
  { value: "ward1", label: "Ward 1 - Central Area" },
  { value: "ward2", label: "Ward 2 - North Zone" },
  { value: "ward3", label: "Ward 3 - South Zone" },
  { value: "ward4", label: "Ward 4 - East Zone" },
  { value: "ward5", label: "Ward 5 - West Zone" },
  { value: "ward6", label: "Ward 6 - Industrial Area" },
  { value: "ward7", label: "Ward 7 - Residential Colony" },
  { value: "ward8", label: "Ward 8 - Market Area" },
];

const priorities = [
  { value: "low", label: "Low", description: "Minor issue, can wait" },
  { value: "medium", label: "Medium", description: "Needs attention soon" },
  { value: "high", label: "High", description: "Urgent attention needed" },
  { value: "urgent", label: "Urgent", description: "Critical, immediate action" },
];

export default function SubmitComplaint() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [photos, setPhotos] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ComplaintFormData>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      category: "",
      ward: "",
      priority: "medium",
      subject: "",
      description: "",
      address: "",
    },
  });

  const onSubmit = async (data: ComplaintFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    console.log("Complaint data:", { ...data, photos });
    
    toast({
      title: "Complaint Submitted Successfully",
      description: "Your complaint has been registered. Complaint ID: CMP-2024-00156",
    });
    
    setIsSubmitting(false);
    navigate("/citizen/complaints");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/citizen/dashboard"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-destructive/10 rounded-xl">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Submit a Complaint</h1>
              <p className="text-muted-foreground">
                Report issues in your area for quick resolution
              </p>
            </div>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Category and Ward */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Complaint Details</CardTitle>
                <CardDescription>Select the category and location of your complaint</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat.value} value={cat.value}>
                                {cat.label}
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
                    name="ward"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ward/Area *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select ward" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {wards.map((ward) => (
                              <SelectItem key={ward.value} value={ward.value}>
                                {ward.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject *</FormLabel>
                      <FormControl>
                        <Input placeholder="Brief subject of your complaint" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Exact Location/Address *</FormLabel>
                      <FormControl>
                        <Input placeholder="Street name, landmark, or detailed address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Priority Selection */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Priority Level</CardTitle>
                <CardDescription>How urgent is this issue?</CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="priority"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="grid grid-cols-2 md:grid-cols-4 gap-3"
                        >
                          {priorities.map((priority) => (
                            <div key={priority.value}>
                              <RadioGroupItem
                                value={priority.value}
                                id={priority.value}
                                className="peer sr-only"
                              />
                              <label
                                htmlFor={priority.value}
                                className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer transition-all
                                  peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5
                                  hover:border-primary/50 hover:bg-muted/50
                                  ${priority.value === "urgent" ? "peer-data-[state=checked]:border-destructive peer-data-[state=checked]:bg-destructive/5" : ""}
                                  ${priority.value === "high" ? "peer-data-[state=checked]:border-warning peer-data-[state=checked]:bg-warning/5" : ""}
                                `}
                              >
                                <span className={`font-semibold text-sm
                                  ${priority.value === "urgent" ? "text-destructive" : ""}
                                  ${priority.value === "high" ? "text-warning" : ""}
                                `}>
                                  {priority.label}
                                </span>
                                <span className="text-xs text-muted-foreground text-center mt-1">
                                  {priority.description}
                                </span>
                              </label>
                            </div>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Description</CardTitle>
                <CardDescription>Provide details about the issue</CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Detailed Description *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe the issue in detail. Include information like how long the problem has existed, its impact, and any other relevant details..."
                          className="min-h-[120px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <div className="flex justify-between">
                        <FormMessage />
                        <span className="text-xs text-muted-foreground">
                          {field.value.length}/1000
                        </span>
                      </div>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Photo Upload */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Photo Evidence</CardTitle>
                <CardDescription>Upload photos to help us understand the issue better</CardDescription>
              </CardHeader>
              <CardContent>
                <FileUpload
                  label="Upload Photos"
                  accept=".jpg,.jpeg,.png"
                  multiple={true}
                  maxSize={5}
                  onChange={setPhotos}
                />
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => navigate("/citizen/dashboard")}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 gap-2" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>Submitting...</>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Complaint
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
