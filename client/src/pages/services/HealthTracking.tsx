// // // import React, { useState, useEffect } from "react";
// // // import { Card } from "@/components/ui/card";
// // // import { Input } from "@/components/ui/input";
// // // import { Textarea } from "@/components/ui/textarea";
// // // import { Button } from "@/components/ui/button";
// // // import { Label } from "@/components/ui/label";
// // // import { toast } from "sonner";
// // // import { motion } from "framer-motion";
// // // import {
// // //   Chart as ChartJS,
// // //   CategoryScale,
// // //   LinearScale,
// // //   PointElement,
// // //   LineElement,
// // //   Title,
// // //   Tooltip,
// // //   Legend,
// // // } from "chart.js";
// // // import { Line } from "react-chartjs-2";
// // // import { Badge } from "@/components/ui/badge";

// // // ChartJS.register(
// // //   CategoryScale,
// // //   LinearScale,
// // //   PointElement,
// // //   LineElement,
// // //   Title,
// // //   Tooltip,
// // //   Legend
// // // );

// // // interface HealthReport {
// // //   _id?: string;
// // //   date: string;
// // //   weight: number;
// // //   mood: number; // 1-5
// // //   appetite: number; // 1-5
// // //   activity: number; // 1-5
// // //   condition: "Good" | "Moderate" | "Bad";
// // // }

// // // const HealthTracking = () => {
// // //   const [form, setForm] = useState({
// // //     weight: "",
// // //     mood: "",
// // //     appetite: "",
// // //     activity: "",
// // //   });

// // //   const [reports, setReports] = useState<HealthReport[]>([]);
// // //   const [loading, setLoading] = useState(false);

// // //   useEffect(() => {
// // //     fetchReports();
// // //   }, []);

// // //   const fetchReports = async () => {
// // //     try {
// // //       const res = await fetch("http://localhost:8000/api/pet/health");
// // //       const data = await res.json();
// // //       if (data.success) {
// // //         setReports(data.reports);
// // //       }
// // //     } catch (err) {
// // //       toast.error("Failed to fetch health reports");
// // //     }
// // //   };

// // //   const submitReport = async () => {
// // //     if (!form.weight || !form.mood || !form.appetite || !form.activity) {
// // //       toast.error("Please fill all fields");
// // //       return;
// // //     }

// // //     const condition =
// // //       Number(form.mood) >= 4 && Number(form.appetite) >= 4 && Number(form.activity) >= 4
// // //         ? "Good"
// // //         : Number(form.mood) >= 3 || Number(form.appetite) >= 3 || Number(form.activity) >= 3
// // //         ? "Moderate"
// // //         : "Bad";

// // //     const report: HealthReport = {
// // //       date: new Date().toISOString(),
// // //       weight: Number(form.weight),
// // //       mood: Number(form.mood),
// // //       appetite: Number(form.appetite),
// // //       activity: Number(form.activity),
// // //       condition,
// // //     };

// // //     try {
// // //       setLoading(true);
// // //       const res = await fetch("http://localhost:8000/api/pet/health", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify(report),
// // //       });
// // //       const data = await res.json();
// // //       if (data.success) {
// // //         toast.success("Daily report saved!");
// // //         setForm({ weight: "", mood: "", appetite: "", activity: "" });
// // //         fetchReports();
// // //       }
// // //     } catch (err) {
// // //       toast.error("Failed to save report");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // Prepare chart data
// // //   const chartData = {
// // //     labels: reports.map((r) => new Date(r.date).toLocaleDateString()),
// // //     datasets: [
// // //       {
// // //         label: "Weight (kg)",
// // //         data: reports.map((r) => r.weight),
// // //         borderColor: "rgba(99, 102, 241, 0.8)",
// // //         backgroundColor: "rgba(99, 102, 241, 0.2)",
// // //         tension: 0.4,
// // //       },
// // //       {
// // //         label: "Mood",
// // //         data: reports.map((r) => r.mood),
// // //         borderColor: "rgba(16, 185, 129, 0.8)",
// // //         backgroundColor: "rgba(16, 185, 129, 0.2)",
// // //         tension: 0.4,
// // //       },
// // //       {
// // //         label: "Appetite",
// // //         data: reports.map((r) => r.appetite),
// // //         borderColor: "rgba(245, 158, 11, 0.8)",
// // //         backgroundColor: "rgba(245, 158, 11, 0.2)",
// // //         tension: 0.4,
// // //       },
// // //       {
// // //         label: "Activity",
// // //         data: reports.map((r) => r.activity),
// // //         borderColor: "rgba(239, 68, 68, 0.8)",
// // //         backgroundColor: "rgba(239, 68, 68, 0.2)",
// // //         tension: 0.4,
// // //       },
// // //     ],
// // //   };

// // //   return (
// // //     <div className="min-h-screen p-10 bg-gradient-to-br from-indigo-50 to-purple-100">
// // //       <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto space-y-10">

// // //         {/* FORM */}
// // //         <Card className="p-8 rounded-2xl shadow-xl bg-white/70 backdrop-blur-lg space-y-6">
// // //           <h1 className="text-3xl font-bold">🐾 Daily Health Report</h1>
// // //           <div className="grid grid-cols-2 gap-4">
// // //             <div>
// // //               <Label>Weight (kg)</Label>
// // //               <Input
// // //                 value={form.weight}
// // //                 onChange={(e) => setForm({ ...form, weight: e.target.value })}
// // //               />
// // //             </div>
// // //             <div>
// // //               <Label>Mood (1-5)</Label>
// // //               <Input
// // //                 value={form.mood}
// // //                 onChange={(e) => setForm({ ...form, mood: e.target.value })}
// // //               />
// // //             </div>
// // //             <div>
// // //               <Label>Appetite (1-5)</Label>
// // //               <Input
// // //                 value={form.appetite}
// // //                 onChange={(e) => setForm({ ...form, appetite: e.target.value })}
// // //               />
// // //             </div>
// // //             <div>
// // //               <Label>Activity (1-5)</Label>
// // //               <Input
// // //                 value={form.activity}
// // //                 onChange={(e) => setForm({ ...form, activity: e.target.value })}
// // //               />
// // //             </div>
// // //           </div>
// // //           <Button onClick={submitReport} disabled={loading} className="mt-4 w-full">
// // //             {loading ? "Saving..." : "Submit Report"}
// // //           </Button>
// // //         </Card>

// // //         {/* WEEKLY CHART */}
// // //         <Card className="p-8 rounded-2xl shadow-xl bg-white/70 backdrop-blur-lg space-y-6">
// // //           <h2 className="text-2xl font-bold">📈 Weekly Health Overview</h2>
// // //           <Line data={chartData} />
// // //         </Card>

// // //         {/* DAILY REPORT LIST */}
// // //         <Card className="p-6 rounded-2xl shadow-xl bg-white/70 backdrop-blur-lg space-y-4">
// // //           <h2 className="text-2xl font-bold">Daily Reports</h2>
// // //           {reports.length === 0 && <p>No reports yet</p>}
// // //           {reports.map((r) => (
// // //             <div
// // //               key={r._id}
// // //               className="flex justify-between items-center p-3 border rounded-lg hover:bg-white/20 transition"
// // //             >
// // //               <div>
// // //                 <p className="font-semibold">{new Date(r.date).toLocaleDateString()}</p>
// // //                 <Badge
// // //                   variant={
// // //                     r.condition === "Good" ? "default" : r.condition === "Moderate" ? "secondary" : "destructive"
// // //                   }
// // //                 >
// // //                   {r.condition}
// // //                 </Badge>
// // //               </div>
// // //               <div className="text-sm">
// // //                 W:{r.weight} | M:{r.mood} | A:{r.appetite} | Act:{r.activity}
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </Card>

// // //       </motion.div>
// // //     </div>
// // //   );
// // // };

// // // export default HealthTracking;

// // import { useEffect, useState, useRef } from "react";
// // import { motion } from "framer-motion";
// // import { Card } from "@/components/ui/card";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Textarea } from "@/components/ui/textarea";
// // import { Label } from "@/components/ui/label";
// // import { Badge } from "@/components/ui/badge";
// // import { Slider } from "@/components/ui/slider";
// // import { toast } from "sonner";
// // import {
// //   Chart as ChartJS,
// //   CategoryScale,
// //   LinearScale,
// //   PointElement,
// //   LineElement,
// //   Title,
// //   Tooltip,
// //   Legend
// // } from "chart.js";
// // import { Line } from "react-chartjs-2";

// // ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// // const ratingLabels = ["", "Very Poor", "Poor", "Average", "Good", "Excellent"];

// // export default function HealthTracking() {
// //   const [form, setForm] = useState({
// //     mood: 3,
// //     appetite: 3,
// //     activity: 3,
// //     hydration: 3,
// //     notes: "",
// //   });
// //   const [image, setImage] = useState<File | null>(null);
// //   const [preview, setPreview] = useState<string | null>(null);
// //   const [loading, setLoading] = useState(false);
// //   const [history, setHistory] = useState<any[]>([]);
// //   const chartRef = useRef<any>(null);

// //   // Fetch last 7 days history
// //   useEffect(() => {
// //     fetch("http://localhost:8000/api/tracker/history")
// //       .then((res) => res.json())
// //       .then((data) => setHistory(data))
// //       .catch(() => toast.error("Failed to fetch history"));
// //   }, []);

// //   const handleImageChange = (file: File | null) => {
// //     if (!file) return;
// //     setImage(file);
// //     setPreview(URL.createObjectURL(file));
// //   };

// //   const submitDailyReport = async () => {
// //     try {
// //       setLoading(true);
// //       const formData = new FormData();
// //       Object.entries(form).forEach(([k, v]) => formData.append(k, v as string));
// //       if (image) formData.append("image", image);

// //       const res = await fetch("http://localhost:8000/api/tracker/add", {
// //         method: "POST",
// //         body: formData,
// //       });

// //       const data = await res.json();
// //       if (!data.success) return toast.error(data.message || "Failed to save report");

// //       toast.success("Daily report saved!");
// //       setHistory((prev) => [data.report, ...prev]);
// //       setForm({ mood: 3, appetite: 3, activity: 3, hydration: 3, notes: "" });
// //       setImage(null);
// //       setPreview(null);
// //     } catch {
// //       toast.error("Server error");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const deleteReport = async (id: string) => {
// //     try {
// //       const res = await fetch(`http://localhost:8000/api/tracker/delete/${id}`, {
// //         method: "DELETE",
// //       });
// //       const data = await res.json();
// //       if (!data.success) return toast.error("Delete failed");
// //       toast.success("Report deleted");
// //       setHistory((prev) => prev.filter((h) => h._id !== id));
// //     } catch {
// //       toast.error("Server error");
// //     }
// //   };

// //   // Prepare chart data
// //   const chartData = {
// //     labels: history.map((h) => new Date(h.createdAt).toLocaleDateString()),
// //     datasets: [
// //       { label: "Mood", data: history.map((h) => h.mood), borderColor: "rgba(99,102,241,1)", backgroundColor: "rgba(99,102,241,0.2)" },
// //       { label: "Appetite", data: history.map((h) => h.appetite), borderColor: "rgba(34,197,94,1)", backgroundColor: "rgba(34,197,94,0.2)" },
// //       { label: "Activity", data: history.map((h) => h.activity), borderColor: "rgba(245,158,11,1)", backgroundColor: "rgba(245,158,11,0.2)" },
// //       { label: "Hydration", data: history.map((h) => h.hydration), borderColor: "rgba(239,68,68,1)", backgroundColor: "rgba(239,68,68,0.2)" },
// //     ],
// //   };

// //   return (
// //     <div className="min-h-screen p-10 bg-gradient-to-br from-indigo-50 to-purple-100">
// //       <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
// //         <h1 className="text-5xl font-bold text-indigo-900">🐾 Pet Health Tracker</h1>
// //         <p className="text-gray-700 mt-2">Track your pet’s daily health and monitor weekly progress</p>
// //       </motion.div>

// //       <div className="grid lg:grid-cols-2 gap-10 max-w-7xl mx-auto">

// //         {/* LEFT: Daily Report */}
// //         <Card className="p-8 bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl space-y-6">
// //           <h2 className="text-2xl font-bold text-indigo-700 mb-4">Daily Health Report</h2>

// //           {["mood", "appetite", "activity", "hydration"].map((field) => (
// //             <div key={field} className="space-y-1">
// //               <Label className="capitalize">{field} (1-5)</Label>
// //               <Slider
// //                 value={[form[field as keyof typeof form] as number]}
// //                 min={1}
// //                 max={5}
// //                 step={1}
// //                 onValueChange={(val) => setForm({ ...form, [field]: val[0] })}
// //               />
// //               <p className="text-sm text-gray-600">{ratingLabels[form[field as keyof typeof form] as number]}</p>
// //             </div>
// //           ))}

// //           <div className="space-y-2">
// //             <Label>Additional Notes</Label>
// //             <Textarea
// //               value={form.notes}
// //               onChange={(e) => setForm({ ...form, notes: e.target.value })}
// //               placeholder="Any additional info..."
// //             />
// //           </div>

// //           <div className="space-y-2">
// //             <Label>Upload Image (optional)</Label>
// //             <Input type="file" accept="image/*" onChange={(e) => handleImageChange(e.target.files?.[0] || null)} />
// //             {preview && <img src={preview} className="w-32 h-32 object-cover rounded-lg mt-2" />}
// //           </div>

// //           <Button onClick={submitDailyReport} disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700">
// //             {loading ? "Saving..." : "Save Daily Report"}
// //           </Button>
// //         </Card>

// //         {/* RIGHT: Chart & History */}
// //         <div className="space-y-6">
// //           <Card className="p-6 rounded-2xl bg-white/70 backdrop-blur-lg shadow-xl">
// //             <h2 className="text-2xl font-bold text-indigo-700 mb-4">Weekly Health Overview</h2>
// //             <Line data={chartData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} ref={chartRef} />
// //           </Card>

// //           <Card className="p-6 rounded-2xl bg-white/70 backdrop-blur-lg shadow-xl max-h-[400px] overflow-y-auto">
// //             <h2 className="text-2xl font-bold text-indigo-700 mb-4">Past Reports</h2>
// //             {history.map((h) => (
// //               <div key={h._id} className="flex justify-between items-center p-3 border-b border-gray-200">
// //                 <div>
// //                   <p className="font-medium">{new Date(h.createdAt).toLocaleDateString()}</p>
// //                   <p className="text-sm text-gray-700">
// //                     Mood: {h.mood}, Appetite: {h.appetite}, Activity: {h.activity}, Hydration: {h.hydration}
// //                   </p>
// //                 </div>
// //                 <Button variant="destructive" size="sm" onClick={() => deleteReport(h._id)}>
// //                   Delete
// //                 </Button>
// //               </div>
// //             ))}
// //           </Card>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { toast } from "sonner";
// import {
//   Card,
//   Button,
//   Label,
//   Badge,
// } from "@/components/ui";
// import {
//   Slider,
//   SliderTrack,
//   SliderRange,
//   SliderThumb,
// } from "@/components/ui/slider";
// import { Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend
// );

// interface HealthReport {
//   _id: string;
//   weight: number;
//   mood: number;
//   appetite: number;
//   activity: number;
//   condition: "Good" | "Moderate" | "Bad";
//   date: string;
// }

// const HealthTracking: React.FC = () => {
//   const [petId, setPetId] = useState(""); // replace with actual pet ID from user
//   const [weight, setWeight] = useState(0);
//   const [mood, setMood] = useState(3);
//   const [appetite, setAppetite] = useState(3);
//   const [activity, setActivity] = useState(3);
//   const [reports, setReports] = useState<HealthReport[]>([]);
//   const [loading, setLoading] = useState(false);

//   // Fetch weekly reports
//   const fetchReports = async () => {
//     if (!petId) return;
//     try {
//       const res = await fetch(
//         `http://localhost:8000/api/pet/health?petId=${petId}`
//       );
//       const data = await res.json();
//       if (data.success) setReports(data.reports);
//     } catch (error) {
//       toast.error("Failed to load reports");
//     }
//   };

//   useEffect(() => {
//     fetchReports();
//   }, [petId]);

//   // Add daily report
//   const addReport = async () => {
//     if (!petId || weight === 0) {
//       toast.error("Pet ID and weight required");
//       return;
//     }
//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:8000/api/pet/health", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ petId, weight, mood, appetite, activity }),
//       });
//       const data = await res.json();
//       if (data.success) {
//         toast.success("Report added!");
//         fetchReports();
//         setWeight(0);
//         setMood(3);
//         setAppetite(3);
//         setActivity(3);
//       } else toast.error(data.message);
//     } catch {
//       toast.error("Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Delete report
//   const deleteReport = async (id: string) => {
//     try {
//       const res = await fetch(`http://localhost:8000/api/pet/health/${id}`, {
//         method: "DELETE",
//       });
//       const data = await res.json();
//       if (data.success) {
//         toast.success("Report deleted");
//         fetchReports();
//       } else toast.error(data.message);
//     } catch {
//       toast.error("Server error");
//     }
//   };

//   // Prepare chart
//   const chartData = {
//     labels: reports.map((r) => new Date(r.date).toLocaleDateString()),
//     datasets: [
//       {
//         label: "Mood",
//         data: reports.map((r) => r.mood),
//         borderColor: "rgb(99, 102, 241)",
//         backgroundColor: "rgba(99, 102, 241,0.2)",
//       },
//       {
//         label: "Appetite",
//         data: reports.map((r) => r.appetite),
//         borderColor: "rgb(16, 185, 129)",
//         backgroundColor: "rgba(16, 185, 129,0.2)",
//       },
//       {
//         label: "Activity",
//         data: reports.map((r) => r.activity),
//         borderColor: "rgb(239, 68, 68)",
//         backgroundColor: "rgba(239, 68, 68,0.2)",
//       },
//       {
//         label: "Weight",
//         data: reports.map((r) => r.weight),
//         borderColor: "rgb(245, 158, 11)",
//         backgroundColor: "rgba(245, 158, 11,0.2)",
//       },
//     ],
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-10">
//       <div className="max-w-4xl mx-auto space-y-10">
//         {/* INPUT FORM */}
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//           <Card className="p-8 rounded-2xl shadow-xl space-y-6 bg-white/80 backdrop-blur-lg">
//             <h1 className="text-2xl font-bold text-indigo-600">
//               🐾 Daily Health Tracker
//             </h1>

//             <div className="space-y-4">
//               <Label>Weight (kg)</Label>
//               <input
//                 type="number"
//                 min={0}
//                 value={weight}
//                 onChange={(e) => setWeight(Number(e.target.value))}
//                 className="w-full border rounded-md p-2"
//               />

//               <div>
//                 <Label>Mood (1-Bad to 5-Good)</Label>
//                 <Slider value={[mood]} onValueChange={(val) => setMood(val[0])} max={5} min={1} step={1}>
//                   <SliderTrack>
//                     <SliderRange />
//                   </SliderTrack>
//                   <SliderThumb />
//                 </Slider>
//                 <div className="text-right">{mood}</div>
//               </div>

//               <div>
//                 <Label>Appetite (1-Bad to 5-Good)</Label>
//                 <Slider value={[appetite]} onValueChange={(val) => setAppetite(val[0])} max={5} min={1} step={1}>
//                   <SliderTrack>
//                     <SliderRange />
//                   </SliderTrack>
//                   <SliderThumb />
//                 </Slider>
//                 <div className="text-right">{appetite}</div>
//               </div>

//               <div>
//                 <Label>Activity (1-Bad to 5-Good)</Label>
//                 <Slider value={[activity]} onValueChange={(val) => setActivity(val[0])} max={5} min={1} step={1}>
//                   <SliderTrack>
//                     <SliderRange />
//                   </SliderTrack>
//                   <SliderThumb />
//                 </Slider>
//                 <div className="text-right">{activity}</div>
//               </div>

//               <Button onClick={addReport} className="w-full" disabled={loading}>
//                 {loading ? "Saving..." : "Add Daily Report"}
//               </Button>
//             </div>
//           </Card>
//         </motion.div>

//         {/* WEEKLY REPORT */}
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//           <Card className="p-8 rounded-2xl shadow-xl space-y-6 bg-white/80 backdrop-blur-lg">
//             <h2 className="text-xl font-bold text-indigo-600">
//               📊 Weekly Health Summary
//             </h2>
//             {reports.length === 0 ? (
//               <p>No reports yet</p>
//             ) : (
//               <>
//                 <Line data={chartData} />
//                 <div className="mt-4 space-y-2">
//                   {reports.map((r) => (
//                     <div key={r._id} className="flex justify-between items-center border-b py-2">
//                       <div>
//                         <span>{new Date(r.date).toLocaleDateString()}</span> -{" "}
//                         <Badge variant={r.condition === "Good" ? "success" : r.condition === "Moderate" ? "secondary" : "destructive"}>
//                           {r.condition}
//                         </Badge>
//                       </div>
//                       <Button variant="outline" size="sm" onClick={() => deleteReport(r._id)}>
//                         Delete
//                       </Button>
//                     </div>
//                   ))}
//                 </div>
//               </>
//             )}
//           </Card>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default HealthTracking;