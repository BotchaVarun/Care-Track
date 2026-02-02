import { useState, useCallback } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { storage, db } from "@/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload, Eye, Activity, FileText, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function EyeScreening() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [step, setStep] = useState<"idle" | "uploading" | "analyzing" | "reporting">("idle");

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type.startsWith("image/")) {
        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
      } else {
        toast({
          title: "Invalid file",
          description: "Please upload an image file (JPG or PNG).",
          variant: "destructive",
        });
      }
    }
  };

  const handleUpload = async () => {
    if (!file || !user) return;

    setIsUploading(true);
    setStep("uploading");

    try {
      // Simulate steps
      await new Promise(r => setTimeout(r, 1500));
      setStep("analyzing");

      const storageRef = ref(storage, `eye-screenings/${user.uid}/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      const imageUrl = await getDownloadURL(storageRef);

      await new Promise(r => setTimeout(r, 2000));
      setStep("reporting");

      const report = "Simulation Result: Your eye health screening appears normal. Please consult with an ophthalmologist for a comprehensive examination.";
      
      await addDoc(collection(db, "patients", user.uid, "eyeScreenings"), {
        imageUrl,
        status: "completed",
        report,
        createdAt: serverTimestamp(),
      });

      await new Promise(r => setTimeout(r, 1500));

      toast({
        title: "Analysis Complete",
        description: "Your eye health report has been generated.",
      });
      setLocation("/dashboard");
    } catch (error: any) {
      toast({
        title: "Upload Failed",
        description: error.message || "Failed to process image.",
        variant: "destructive",
      });
      setStep("idle");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-display font-bold text-slate-900">Eye Health AI Screening</h1>
        <p className="text-slate-500">Advanced AI-powered analysis for early detection of eye conditions</p>
      </div>

      <AnimatePresence mode="wait">
        {step === "idle" ? (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="border-2 border-dashed border-slate-200 hover:border-blue-400 transition-colors">
              <CardContent className="p-12 flex flex-col items-center gap-6">
                {preview ? (
                  <div className="relative group">
                    <img 
                      src={preview} 
                      alt="Preview" 
                      className="max-h-64 rounded-lg shadow-lg"
                    />
                    <button 
                      onClick={() => { setFile(null); setPreview(null); }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-md"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4 text-slate-400">
                    <div className="p-4 bg-slate-50 rounded-full">
                      <Upload className="h-10 w-10" />
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-medium text-slate-600">Drag and drop or click to upload</p>
                      <p className="text-sm">Supports JPG, PNG (Max 10MB)</p>
                    </div>
                  </div>
                )}
                
                <input
                  type="file"
                  id="eye-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={onFileChange}
                />
                
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => document.getElementById('eye-upload')?.click()}>
                    {preview ? "Change Image" : "Select Image"}
                  </Button>
                  {preview && (
                    <Button onClick={handleUpload} className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20">
                      Start AI Screening
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <Card className="w-full max-w-md bg-white shadow-2xl border-none relative overflow-hidden">
              <div className="absolute inset-0 bg-blue-500/5" />
              <CardContent className="p-8 space-y-8 relative">
                <div className="flex flex-col items-center gap-6">
                  {/* Eye Scanning Animation */}
                  <div className="relative w-48 h-48 rounded-full border-4 border-blue-100 flex items-center justify-center overflow-hidden bg-slate-900">
                    {preview && (
                      <img 
                        src={preview} 
                        alt="Scanning" 
                        className="w-full h-full object-cover opacity-50"
                      />
                    )}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400 to-transparent h-1 w-full z-20"
                      animate={{ top: ["0%", "100%", "0%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      style={{ boxShadow: "0 0 15px 2px rgba(96, 165, 250, 0.8)" }}
                    />
                    <div className="absolute inset-0 bg-blue-500/10 animate-pulse" />
                    <Eye className="absolute h-12 w-12 text-blue-400 z-10 opacity-80" />
                  </div>

                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold text-slate-900">
                      {step === "uploading" && "Uploading Image..."}
                      {step === "analyzing" && "Analyzing Eye Health..."}
                      {step === "reporting" && "Generating Diagnostic Report..."}
                    </h3>
                    <div className="flex items-center justify-center gap-2 text-blue-600 font-medium">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <p className="text-sm">Artificial Intelligence at work</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${step !== "uploading" ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"}`}>
                      {step !== "uploading" ? <CheckCircle2 className="h-5 w-5" /> : <Upload className="h-5 w-5" />}
                    </div>
                    <span className={step === "uploading" ? "font-bold" : "text-slate-400"}>Secure Image Upload</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${step === "reporting" ? "bg-green-100 text-green-600" : step === "analyzing" ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-400"}`}>
                      {step === "reporting" ? <CheckCircle2 className="h-5 w-5" /> : <Activity className="h-5 w-5" />}
                    </div>
                    <span className={step === "analyzing" ? "font-bold" : "text-slate-400"}>Advanced Neural Processing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${step === "reporting" ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-400"}`}>
                      <FileText className="h-5 w-5" />
                    </div>
                    <span className={step === "reporting" ? "font-bold" : "text-slate-400"}>Medical Insights Report</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
