// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectTrigger,
//   SelectValue,
//   SelectContent,
//   SelectItem,
// } from "@/components/ui/select";
// import { Badge } from "@/components/ui/badge";
// import { toast } from "sonner";
// import jsPDF from "jspdf";

// export default function DietPlanner() {
//   const [form, setForm] = useState({
//     name: "",
//     type: "",
//     breed: "",
//     age: "",
//     weight: "",
//     symptoms: "",
//   });

//   const [image, setImage] = useState<File | null>(null);
//   const [preview, setPreview] = useState<string | null>(null);
//   const [result, setResult] = useState<any>(null);
//   const [loading, setLoading] = useState(false);

//   function handleImageChange(file: File | null) {
//     if (!file) return;
//     setImage(file);
//     setPreview(URL.createObjectURL(file));
//   }

//   async function generateDiet() {
//     if (!form.name || !form.type || !form.symptoms) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     if (!image) {
//       toast.error("Pet image is required");
//       return;
//     }

//     try {
//       setLoading(true);

//       const formData = new FormData();
//       Object.entries(form).forEach(([key, value]) =>
//         formData.append(key, value)
//       );
//       formData.append("image", image);

//       const res = await fetch(
//         "http://localhost:8000/api/pet/analyze",
//         {
//           method: "POST",
//           body: formData,
//         }
//       );

//       const data = await res.json();

//       if (!data.success) {
//         toast.error(data.message || "Something went wrong");
//         return;
//       }

//       setResult(data.consultation);
//       toast.success("AI Diet Generated Successfully!");
//     } catch (error) {
//       toast.error("Server error");
//     } finally {
//       setLoading(false);
//     }
//   }

//   function downloadPDF() {
//     if (!result) return;

//     const doc = new jsPDF();
//     doc.setFontSize(16);
//     doc.text("AI Pet Diet Plan", 10, 15);

//     doc.setFontSize(12);
//     doc.text(`Diet Suggestion:\n${result.dietSuggestion}`, 10, 30);
//     doc.text(`Hydration Advice:\n${result.hydrationAdvice}`, 10, 80);
//     doc.text(`Warning:\n${result.warning}`, 10, 120);

//     doc.save(`${form.name}-diet-plan.pdf`);
//   }

//   function resetForm() {
//     setForm({
//       name: "",
//       type: "",
//       breed: "",
//       age: "",
//       weight: "",
//       symptoms: "",
//     });
//     setImage(null);
//     setPreview(null);
//     setResult(null);
//   }

//   const severityColor =
//     result?.severity === "High"
//       ? "destructive"
//       : result?.severity === "Medium"
//       ? "secondary"
//       : "default";

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-10">
//       <div className="grid lg:grid-cols-2 gap-10 max-w-7xl mx-auto">

//         {/* LEFT SIDE - FORM */}
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//           <Card className="p-8 space-y-6 rounded-2xl shadow-xl bg-white/70 backdrop-blur-lg">

//             <h1 className="text-3xl font-bold">
//               🐾 AI Pet Diet Consultation
//             </h1>

//             <div className="space-y-2">
//               <Label>Pet Name *</Label>
//               <Input
//                 value={form.name}
//                 onChange={(e) =>
//                   setForm({ ...form, name: e.target.value })
//                 }
//               />
//             </div>

//             <div className="space-y-2">
//               <Label>Pet Type *</Label>
//               <Select
//                 onValueChange={(value) =>
//                   setForm({ ...form, type: value })
//                 }
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="Dog">Dog</SelectItem>
//                   <SelectItem value="Cat">Cat</SelectItem>
//                   <SelectItem value="Bird">Bird</SelectItem>
//                   <SelectItem value="Cow">Cow</SelectItem>
//                   <SelectItem value="Horse">Horse</SelectItem>
//                   <SelectItem value="Rabbit">Rabbit</SelectItem>
//                   <SelectItem value="Other">Other</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             <Input
//               placeholder="Breed"
//               value={form.breed}
//               onChange={(e) =>
//                 setForm({ ...form, breed: e.target.value })
//               }
//             />

//             <div className="grid grid-cols-2 gap-4">
//               <Input
//                 placeholder="Age (e.g., 2 years)"
//                 value={form.age}
//                 onChange={(e) =>
//                   setForm({ ...form, age: e.target.value })
//                 }
//               />

//               <Input
//                 placeholder="Weight (e.g., 10 kg)"
//                 value={form.weight}
//                 onChange={(e) =>
//                   setForm({ ...form, weight: e.target.value })
//                 }
//               />
//             </div>

//             <Textarea
//               placeholder="Describe symptoms *"
//               value={form.symptoms}
//               onChange={(e) =>
//                 setForm({ ...form, symptoms: e.target.value })
//               }
//             />

//             {/* IMAGE UPLOAD */}
//             <div className="space-y-2">
//               <Label>Pet Image *</Label>
//               <Input
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) =>
//                   handleImageChange(e.target.files?.[0] || null)
//                 }
//               />
//               {preview && (
//                 <img
//                   src={preview}
//                   alt="preview"
//                   className="w-32 h-32 object-cover rounded-lg border mt-2"
//                 />
//               )}
//             </div>

//             <div className="flex gap-4">
//               <Button
//                 onClick={generateDiet}
//                 disabled={loading}
//                 className="flex-1"
//               >
//                 {loading ? "Generating..." : "Generate AI Plan"}
//               </Button>

//               <Button
//                 variant="outline"
//                 onClick={resetForm}
//               >
//                 Reset
//               </Button>
//             </div>

//           </Card>
//         </motion.div>

//         {/* RIGHT SIDE - RESULT */}
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//           {result && (
//             <Card className="p-8 rounded-2xl shadow-xl bg-white/80 backdrop-blur-lg space-y-6">

//               <div className="flex justify-between items-center">
//                 <h2 className="text-2xl font-bold">
//                   Consultation Result
//                 </h2>

//                 {result.severity && (
//                   <Badge variant={severityColor}>
//                     {result.severity} Severity
//                   </Badge>
//                 )}
//               </div>

//               <div>
//                 <h3 className="font-semibold text-indigo-600">
//                   🍽 Diet Suggestion
//                 </h3>
//                 <p className="mt-2 whitespace-pre-line">
//                   {result.dietSuggestion}
//                 </p>
//               </div>

//               <div>
//                 <h3 className="font-semibold text-blue-600">
//                   💧 Hydration Advice
//                 </h3>
//                 <p className="mt-2 whitespace-pre-line">
//                   {result.hydrationAdvice}
//                 </p>
//               </div>

//               <div>
//                 <h3 className="font-semibold text-red-500">
//                   ⚠ Warning
//                 </h3>
//                 <p className="mt-2 whitespace-pre-line">
//                   {result.warning}
//                 </p>
//               </div>

//               <Button onClick={downloadPDF}>
//                 Download PDF
//               </Button>

//             </Card>
//           )}
//         </motion.div>

//       </div>
//     </div>
//   );
// }





// // import { useState, useRef } from "react";
// // import { motion } from "framer-motion";
// // import { useDropzone } from "react-dropzone";
// // import { Card } from "@/components/ui/card";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Textarea } from "@/components/ui/textarea";
// // import { Label } from "@/components/ui/label";
// // import { Badge } from "@/components/ui/badge";
// // import { toast } from "sonner";
// // import jsPDF from "jspdf";

// // export default function DietPlanner() {
// //   const resultRef = useRef<HTMLDivElement>(null);

// //   const [form, setForm] = useState({
// //     name: "",
// //     type: "",
// //     breed: "",
// //     age: "",
// //     weight: "",
// //     symptoms: "",
// //   });

// //   const [image, setImage] = useState<File | null>(null);
// //   const [preview, setPreview] = useState<string | null>(null);
// //   const [result, setResult] = useState<any>(null);
// //   const [loading, setLoading] = useState(false);
// //   const [uploadProgress, setUploadProgress] = useState(0);
// //   const [typingText, setTypingText] = useState("");

// //   const onDrop = (acceptedFiles: File[]) => {
// //     const file = acceptedFiles[0];
// //     if (!file) return;
// //     setImage(file);
// //     setPreview(URL.createObjectURL(file));
// //   };

// //   const { getRootProps, getInputProps } = useDropzone({
// //     onDrop,
// //     accept: { "image/*": [] },
// //   });

// //   async function generateDiet() {
// //     if (!form.name || !form.type || !form.symptoms) {
// //       toast.error("Required fields missing");
// //       return;
// //     }

// //     if (!image) {
// //       toast.error("Pet image required");
// //       return;
// //     }

// //     try {
// //       setLoading(true);
// //       setTypingText("");

// //       const formData = new FormData();
// //       Object.entries(form).forEach(([key, value]) =>
// //         formData.append(key, value)
// //       );
// //       formData.append("image", image);

// //       const xhr = new XMLHttpRequest();
// //       xhr.open("POST", "http://localhost:8000/api/pet/analyze");

// //       xhr.upload.onprogress = (e) => {
// //         if (e.lengthComputable) {
// //           setUploadProgress(Math.round((e.loaded / e.total) * 100));
// //         }
// //       };

// //       xhr.onload = () => {
// //         const data = JSON.parse(xhr.response);

// //         if (!data.success) {
// //           toast.error("AI generation failed");
// //           setLoading(false);
// //           return;
// //         }

// //         setResult(data.consultation);
// //         simulateTyping(data.consultation.dietSuggestion);
// //         setLoading(false);
// //         toast.success("AI Plan Ready 🚀");

// //         setTimeout(() => {
// //           resultRef.current?.scrollIntoView({ behavior: "smooth" });
// //         }, 300);
// //       };

// //       xhr.send(formData);
// //     } catch {
// //       toast.error("Server error");
// //       setLoading(false);
// //     }
// //   }

// //   function simulateTyping(text: string) {
// //     let i = 0;
// //     const interval = setInterval(() => {
// //       setTypingText((prev) => prev + text.charAt(i));
// //       i++;
// //       if (i >= text.length) clearInterval(interval);
// //     }, 10);
// //   }

// //   function downloadPDF() {
// //     if (!result) return;

// //     const doc = new jsPDF();
// //     doc.setFontSize(16);
// //     doc.text("AI Pet Diet Consultation", 10, 15);

// //     doc.setFontSize(12);
// //     doc.text(result.dietSuggestion, 10, 30);
// //     doc.text(result.hydrationAdvice, 10, 80);
// //     doc.text(result.warning, 10, 120);

// //     doc.save(`${form.name}-diet-plan.pdf`);
// //   }

// //   const severityColor =
// //     result?.severity === "High"
// //       ? "destructive"
// //       : result?.severity === "Medium"
// //       ? "secondary"
// //       : "default";

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white p-10">

// //       {/* HERO */}
// //       <motion.div
// //         initial={{ opacity: 0, y: -40 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         className="text-center mb-12"
// //       >
// //         <h1 className="text-5xl font-bold">
// //           AI Pet Nutrition Intelligence
// //         </h1>
// //         <p className="text-gray-300 mt-4">
// //           Veterinary-level diet insights powered by AI
// //         </p>
// //       </motion.div>

// //       <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">

// //         {/* LEFT PANEL */}
// //         <Card className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 space-y-6">

// //           <Input placeholder="Pet Name"
// //             onChange={(e) => setForm({ ...form, name: e.target.value })} />

// //           <Input placeholder="Pet Type (Dog, Cat...)"
// //             onChange={(e) => setForm({ ...form, type: e.target.value })} />

// //           <Input placeholder="Breed"
// //             onChange={(e) => setForm({ ...form, breed: e.target.value })} />

// //           <div className="grid grid-cols-2 gap-4">
// //             <Input placeholder="Age"
// //               onChange={(e) => setForm({ ...form, age: e.target.value })} />
// //             <Input placeholder="Weight"
// //               onChange={(e) => setForm({ ...form, weight: e.target.value })} />
// //           </div>

// //           <Textarea placeholder="Describe symptoms..."
// //             onChange={(e) => setForm({ ...form, symptoms: e.target.value })} />

// //           {/* DRAG DROP */}
// //           <div {...getRootProps()}
// //             className="border-2 border-dashed border-white/30 rounded-xl p-6 text-center cursor-pointer hover:border-white transition">
// //             <input {...getInputProps()} />
// //             {preview ? (
// //               <img src={preview} className="w-32 h-32 mx-auto rounded-lg object-cover" />
// //             ) : (
// //               <p>Drag & Drop Pet Image or Click</p>
// //             )}
// //           </div>

// //           {uploadProgress > 0 && loading && (
// //             <div className="w-full bg-gray-700 rounded-full h-2">
// //               <div
// //                 className="bg-indigo-500 h-2 rounded-full"
// //                 style={{ width: `${uploadProgress}%` }}
// //               />
// //             </div>
// //           )}

// //           <Button
// //             onClick={generateDiet}
// //             disabled={loading}
// //             className="w-full bg-indigo-600 hover:bg-indigo-700"
// //           >
// //             {loading ? "Analyzing..." : "Generate AI Plan"}
// //           </Button>

// //         </Card>

// //         {/* RIGHT PANEL */}
// //         <div ref={resultRef}>
// //           {result && (
// //             <Card className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 space-y-6">

// //               <div className="flex justify-between items-center">
// //                 <h2 className="text-2xl font-bold">
// //                   Consultation Report
// //                 </h2>

// //                 {result.severity && (
// //                   <Badge variant={severityColor}>
// //                     {result.severity}
// //                   </Badge>
// //                 )}
// //               </div>

// //               <div>
// //                 <h3 className="font-semibold text-indigo-400">
// //                   🍽 Diet Strategy
// //                 </h3>
// //                 <p className="mt-2 whitespace-pre-line">
// //                   {typingText}
// //                 </p>
// //               </div>

// //               <div>
// //                 <h3 className="font-semibold text-blue-400">
// //                   💧 Hydration Plan
// //                 </h3>
// //                 <p className="mt-2 whitespace-pre-line">
// //                   {result.hydrationAdvice}
// //                 </p>
// //               </div>

// //               <div>
// //                 <h3 className="font-semibold text-red-400">
// //                   ⚠ Medical Advisory
// //                 </h3>
// //                 <p className="mt-2 whitespace-pre-line">
// //                   {result.warning}
// //                 </p>
// //               </div>

// //               <Button
// //                 onClick={downloadPDF}
// //                 className="w-full bg-white text-black hover:bg-gray-200"
// //               >
// //                 Download Full Report (PDF)
// //               </Button>

// //             </Card>
// //           )}
// //         </div>

// //       </div>
// //     </div>
// //   );
// // }



import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Trash, Menu } from "lucide-react";
import jsPDF from "jspdf";

export default function DietPlanner() {
  const [form, setForm] = useState({
    name: "",
    type: "",
    breed: "",
    age: "",
    weight: "",
    symptoms: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // ✅ NEW STATES
  const [history, setHistory] = useState<any[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  async function fetchHistory() {
    try {
      const res = await fetch("http://localhost:8000/api/pet/history");
      const data = await res.json();

      if (data.success && Array.isArray(data.history)) {
        setHistory(data.history);
      }
    } catch {
      setHistory([]);
    }
  }

  function handleImageChange(file: File | null) {
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  async function generateDiet() {
    if (!form.name || !form.type || !form.symptoms) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!image) {
      toast.error("Pet image is required");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) =>
        formData.append(key, value)
      );
      formData.append("image", image);

      const res = await fetch(
        "http://localhost:8000/api/pet/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (!data.success) {
        toast.error("Something went wrong");
        return;
      }

      setResult(data.consultation);
      toast.success("AI Diet Generated Successfully!");
      fetchHistory(); // refresh history
    } catch {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  }

  async function deleteHistory(id: string) {
    await fetch(`http://localhost:8000/api/pet/${id}`, {
      method: "DELETE",
    });

    setHistory((prev) => prev.filter((item) => item._id !== id));

    if (result?._id === id) {
      setResult(null);
    }
  }

  function downloadPDF() {
    if (!result) return;

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("AI Pet Diet Plan", 10, 15);

    doc.setFontSize(12);
    doc.text(`Diet Suggestion:\n${result.dietSuggestion}`, 10, 30);
    doc.text(`Hydration Advice:\n${result.hydrationAdvice}`, 10, 80);
    doc.text(`Warning:\n${result.warning}`, 10, 120);

    doc.save(`${form.name}-diet-plan.pdf`);
  }

  function resetForm() {
    setForm({
      name: "",
      type: "",
      breed: "",
      age: "",
      weight: "",
      symptoms: "",
    });
    setImage(null);
    setPreview(null);
    setResult(null);
  }

  const severityColor =
    result?.severity === "High"
      ? "destructive"
      : result?.severity === "Medium"
      ? "secondary"
      : "default";

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">

      {/* ✅ HISTORY SIDEBAR */}
      <motion.div
        animate={{ width: sidebarOpen ? 280 : 0 }}
        className="bg-white shadow-xl overflow-hidden"
      >
        <div className="p-4 font-bold border-b flex justify-between">
          History
        </div>

        <div className="p-4 space-y-3">
          {history.map((item) => (
            <Card
              key={item._id}
              className="p-3 cursor-pointer hover:shadow-md"
            >
              <div onClick={() => setResult(item)}>
                <p className="font-semibold text-sm">
                  {item.name}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>

              <Button
                size="sm"
                variant="destructive"
                className="mt-2 w-full"
                onClick={() => deleteHistory(item._id)}
              >
                <Trash size={14} /> Delete
              </Button>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-10">

        {/* Sidebar Toggle */}
        <Button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="mb-6"
        >
          <Menu size={16} />
        </Button>

        <div className="grid lg:grid-cols-2 gap-10 max-w-7xl mx-auto">

          {/* LEFT SIDE - FORM (UNCHANGED) */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card className="p-8 space-y-6 rounded-2xl shadow-xl bg-white/70 backdrop-blur-lg">

              <h1 className="text-3xl font-bold">
                🐾 AI Pet Diet Consultation
              </h1>

              <div className="space-y-2">
                <Label>Pet Name *</Label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Pet Type *</Label>
                <Select
                  onValueChange={(value) =>
                    setForm({ ...form, type: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dog">Dog</SelectItem>
                    <SelectItem value="Cat">Cat</SelectItem>
                    <SelectItem value="Bird">Bird</SelectItem>
                    <SelectItem value="Cow">Cow</SelectItem>
                    <SelectItem value="Horse">Horse</SelectItem>
                    <SelectItem value="Rabbit">Rabbit</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Input
                placeholder="Breed"
                value={form.breed}
                onChange={(e) =>
                  setForm({ ...form, breed: e.target.value })
                }
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  placeholder="Age"
                  value={form.age}
                  onChange={(e) =>
                    setForm({ ...form, age: e.target.value })
                  }
                />

                <Input
                  placeholder="Weight"
                  value={form.weight}
                  onChange={(e) =>
                    setForm({ ...form, weight: e.target.value })
                  }
                />
              </div>

              <Textarea
                placeholder="Describe symptoms *"
                value={form.symptoms}
                onChange={(e) =>
                  setForm({ ...form, symptoms: e.target.value })
                }
              />

              <div className="space-y-2">
                <Label>Pet Image *</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    handleImageChange(e.target.files?.[0] || null)
                  }
                />
                {preview && (
                  <img
                    src={preview}
                    className="w-32 h-32 object-cover rounded-lg border mt-2"
                  />
                )}
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={generateDiet}
                  disabled={loading}
                  className="flex-1"
                >
                  {loading ? "Generating..." : "Generate AI Plan"}
                </Button>

                <Button
                  variant="outline"
                  onClick={resetForm}
                >
                  Reset
                </Button>
              </div>

            </Card>
          </motion.div>

          {/* RIGHT SIDE - RESULT (UNCHANGED) */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {result && (
              <Card className="p-8 rounded-2xl shadow-xl bg-white/80 backdrop-blur-lg space-y-6">

                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">
                    Consultation Result
                  </h2>

                  {result.severity && (
                    <Badge variant={severityColor}>
                      {result.severity} Severity
                    </Badge>
                  )}
                </div>

                <div>
                  <h3 className="font-semibold text-indigo-600">
                    🍽 Diet Suggestion
                  </h3>
                  <p className="mt-2 whitespace-pre-line">
                    {result.dietSuggestion}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-blue-600">
                    💧 Hydration Advice
                  </h3>
                  <p className="mt-2 whitespace-pre-line">
                    {result.hydrationAdvice}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-red-500">
                    ⚠ Warning
                  </h3>
                  <p className="mt-2 whitespace-pre-line">
                    {result.warning}
                  </p>
                </div>

                <Button onClick={downloadPDF}>
                  Download PDF
                </Button>

              </Card>
            )}
          </motion.div>

        </div>
      </div>
    </div>
  );
}