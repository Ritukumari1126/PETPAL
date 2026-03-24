// // import { useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { PawPrint, Mail, Lock, User, Phone, ArrowLeft, Eye, EyeOff } from "lucide-react";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { supabase } from "@/integrations/supabase/client";
// // import { useNavigate } from "react-router-dom";
// // import { toast } from "sonner";
// // import { useAuth } from "@/contexts/AuthContext";
// // import { Navigate } from "react-router-dom";

// // type AuthMode = "login" | "signup" | "otp";

// // export default function Auth() {
// //   const { user, loading } = useAuth();
// //   const navigate = useNavigate();
// //   const [mode, setMode] = useState<AuthMode>("login");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [fullName, setFullName] = useState("");
// //   const [phone, setPhone] = useState("");
// //   const [otpSent, setOtpSent] = useState(false);
// //   const [otpToken, setOtpToken] = useState("");
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [isLoading, setIsLoading] = useState(false);

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-background">
// //         <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
// //       </div>
// //     );
// //   }

// //   if (user) {
// //     return <Navigate to="/" replace />;
// //   }

// //   const handleEmailLogin = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setIsLoading(true);
// //     const { error } = await supabase.auth.signInWithPassword({ email, password });
// //     if (error) {
// //       toast.error(error.message);
// //     } else {
// //       toast.success("Welcome back!");
// //       navigate("/");
// //     }
// //     setIsLoading(false);
// //   };

// //   const handleEmailSignup = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setIsLoading(true);
// //     const { error } = await supabase.auth.signUp({
// //       email,
// //       password,
// //       options: {
// //         emailRedirectTo: window.location.origin,
// //         data: { full_name: fullName },
// //       },
// //     });
// //     if (error) {
// //       toast.error(error.message);
// //     } else {
// //       toast.success("Check your email for verification link!");
// //     }
// //     setIsLoading(false);
// //   };

// //   const handleGoogleLogin = async () => {
// //     const { error } = await supabase.auth.signInWithOAuth({
// //       provider: "google",
// //       options: { redirectTo: window.location.origin },
// //     });
// //     if (error) toast.error(error.message);
// //   };

// //   const handleSendOtp = async () => {
// //     if (!phone) {
// //       toast.error("Please enter your phone number");
// //       return;
// //     }
// //     setIsLoading(true);
// //     const { error } = await supabase.auth.signInWithOtp({ phone });
// //     if (error) {
// //       toast.error(error.message);
// //     } else {
// //       setOtpSent(true);
// //       toast.success("OTP sent to your phone!");
// //     }
// //     setIsLoading(false);
// //   };

// //   const handleVerifyOtp = async () => {
// //     setIsLoading(true);
// //     const { error } = await supabase.auth.verifyOtp({
// //       phone,
// //       token: otpToken,
// //       type: "sms",
// //     });
// //     if (error) {
// //       toast.error(error.message);
// //     } else {
// //       toast.success("Phone verified!");
// //       navigate("/");
// //     }
// //     setIsLoading(false);
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden px-4">
// //       {/* Background */}
// //       <div className="absolute inset-0 -z-10">
// //         <div className="absolute top-20 left-10 w-72 h-72 bg-coral-light rounded-full blur-3xl opacity-60" />
// //         <div className="absolute bottom-20 right-10 w-96 h-96 bg-sage-light rounded-full blur-3xl opacity-50" />
// //       </div>

// //       <motion.div
// //         initial={{ opacity: 0, y: 20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         className="w-full max-w-md"
// //       >
// //         {/* Logo */}
// //         <div className="text-center mb-8">
// //           <a href="/" className="inline-flex items-center gap-2 mb-4">
// //             <div className="w-12 h-12 gradient-hero rounded-xl flex items-center justify-center">
// //               <PawPrint className="w-7 h-7 text-primary-foreground" />
// //             </div>
// //             <span className="text-2xl font-bold text-foreground">
// //               Pet<span className="text-primary">Pal</span>
// //             </span>
// //           </a>
// //           <p className="text-muted-foreground">
// //             {mode === "login" ? "Welcome back! Sign in to your account" : 
// //              mode === "signup" ? "Create your PetPal account" :
// //              "Sign in with your phone number"}
// //           </p>
// //         </div>

// //         {/* Card */}
// //         <div className="bg-card rounded-2xl shadow-medium p-6 space-y-6">
// //           <AnimatePresence mode="wait">
// //             {mode === "otp" ? (
// //               <motion.div
// //                 key="otp"
// //                 initial={{ opacity: 0, x: 20 }}
// //                 animate={{ opacity: 1, x: 0 }}
// //                 exit={{ opacity: 0, x: -20 }}
// //                 className="space-y-4"
// //               >
// //                 <button onClick={() => { setMode("login"); setOtpSent(false); }} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
// //                   <ArrowLeft className="w-4 h-4" /> Back
// //                 </button>
// //                 <div className="space-y-2">
// //                   <Label>Phone Number</Label>
// //                   <div className="relative">
// //                     <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                     <Input
// //                       placeholder="+1234567890"
// //                       value={phone}
// //                       onChange={(e) => setPhone(e.target.value)}
// //                       className="pl-10"
// //                     />
// //                   </div>
// //                 </div>
// //                 {!otpSent ? (
// //                   <Button onClick={handleSendOtp} disabled={isLoading} className="w-full gradient-hero text-primary-foreground border-0">
// //                     {isLoading ? "Sending..." : "Send OTP"}
// //                   </Button>
// //                 ) : (
// //                   <>
// //                     <div className="space-y-2">
// //                       <Label>Enter OTP</Label>
// //                       <Input
// //                         placeholder="123456"
// //                         value={otpToken}
// //                         onChange={(e) => setOtpToken(e.target.value)}
// //                         maxLength={6}
// //                       />
// //                     </div>
// //                     <Button onClick={handleVerifyOtp} disabled={isLoading} className="w-full gradient-hero text-primary-foreground border-0">
// //                       {isLoading ? "Verifying..." : "Verify OTP"}
// //                     </Button>
// //                   </>
// //                 )}
// //               </motion.div>
// //             ) : (
// //               <motion.form
// //                 key={mode}
// //                 initial={{ opacity: 0, x: 20 }}
// //                 animate={{ opacity: 1, x: 0 }}
// //                 exit={{ opacity: 0, x: -20 }}
// //                 onSubmit={mode === "login" ? handleEmailLogin : handleEmailSignup}
// //                 className="space-y-4"
// //               >
// //                 {mode === "signup" && (
// //                   <div className="space-y-2">
// //                     <Label>Full Name</Label>
// //                     <div className="relative">
// //                       <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                       <Input
// //                         placeholder="Your name"
// //                         value={fullName}
// //                         onChange={(e) => setFullName(e.target.value)}
// //                         className="pl-10"
// //                         required
// //                       />
// //                     </div>
// //                   </div>
// //                 )}
// //                 <div className="space-y-2">
// //                   <Label>Email</Label>
// //                   <div className="relative">
// //                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                     <Input
// //                       type="email"
// //                       placeholder="you@example.com"
// //                       value={email}
// //                       onChange={(e) => setEmail(e.target.value)}
// //                       className="pl-10"
// //                       required
// //                     />
// //                   </div>
// //                 </div>
// //                 <div className="space-y-2">
// //                   <Label>Password</Label>
// //                   <div className="relative">
// //                     <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                     <Input
// //                       type={showPassword ? "text" : "password"}
// //                       placeholder="••••••••"
// //                       value={password}
// //                       onChange={(e) => setPassword(e.target.value)}
// //                       className="pl-10 pr-10"
// //                       required
// //                       minLength={6}
// //                     />
// //                     <button
// //                       type="button"
// //                       onClick={() => setShowPassword(!showPassword)}
// //                       className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
// //                     >
// //                       {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
// //                     </button>
// //                   </div>
// //                 </div>
// //                 <Button type="submit" disabled={isLoading} className="w-full gradient-hero text-primary-foreground border-0">
// //                   {isLoading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
// //                 </Button>
// //               </motion.form>
// //             )}
// //           </AnimatePresence>

// //           {mode !== "otp" && (
// //             <>
// //               {/* Divider */}
// //               <div className="relative">
// //                 <div className="absolute inset-0 flex items-center">
// //                   <div className="w-full border-t border-border" />
// //                 </div>
// //                 <div className="relative flex justify-center text-xs uppercase">
// //                   <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
// //                 </div>
// //               </div>

// //               {/* Social & OTP buttons */}
// //               <div className="grid grid-cols-2 gap-3">
// //                 <Button variant="outline" onClick={handleGoogleLogin} className="w-full">
// //                   <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
// //                     <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
// //                     <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
// //                     <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
// //                     <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
// //                   </svg>
// //                   Google
// //                 </Button>
// //                 <Button variant="outline" onClick={() => setMode("otp")} className="w-full">
// //                   <Phone className="w-4 h-4 mr-2" />
// //                   Phone OTP
// //                 </Button>
// //               </div>

// //               {/* Toggle mode */}
// //               <p className="text-center text-sm text-muted-foreground">
// //                 {mode === "login" ? "Don't have an account? " : "Already have an account? "}
// //                 <button
// //                   onClick={() => setMode(mode === "login" ? "signup" : "login")}
// //                   className="text-primary font-medium hover:underline"
// //                 >
// //                   {mode === "login" ? "Sign Up" : "Sign In"}
// //                 </button>
// //               </p>
// //             </>
// //           )}
// //         </div>
// //       </motion.div>
// //     </div>
// //   );
// // }


// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { PawPrint, Mail, Lock, User, Phone, ArrowLeft, Eye, EyeOff } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { supabase } from "@/integrations/supabase/client";
// //import { lovable } from "@/integrations/lovable/index";
// import { useNavigate } from "react-router-dom";
// import { toast } from "sonner";
// import { useAuth } from "@/contexts/AuthContext";
// import { Navigate } from "react-router-dom";

// type AuthMode = "login" | "signup" | "otp";

// export default function Auth() {
//   const { user, loading } = useAuth();
//   const navigate = useNavigate();
//   const [mode, setMode] = useState<AuthMode>("login");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [fullName, setFullName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [otpToken, setOtpToken] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-background">
//         <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
//       </div>
//     );
//   }

//   if (user) {
//     return <Navigate to="/" replace />;
//   }

//   const handleEmailLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     const { error } = await supabase.auth.signInWithPassword({ email, password });
//     if (error) {
//       toast.error(error.message);
//     } else {
//       toast.success("Welcome back!");
//       navigate("/");
//     }
//     setIsLoading(false);
//   };

//   const handleEmailSignup = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     const { error } = await supabase.auth.signUp({
//       email,
//       password,
//       options: {
//         emailRedirectTo: window.location.origin,
//         data: { full_name: fullName },
//       },
//     });
//     if (error) {
//       toast.error(error.message);
//     } else {
//       toast.success("Check your email for verification link!");
//     }
//     setIsLoading(false);
//   };

//   const handleGoogleLogin = async () => {
//     const { error } = await lovable.auth.signInWithOAuth("google", {
//       redirect_uri: window.location.origin,
//     });
//     if (error) toast.error(error.message);
//   };

//   const handleSendOtp = async () => {
//     if (!phone) {
//       toast.error("Please enter your phone number");
//       return;
//     }
//     setIsLoading(true);
//     const { error } = await supabase.auth.signInWithOtp({ phone });
//     if (error) {
//       toast.error(error.message);
//     } else {
//       setOtpSent(true);
//       toast.success("OTP sent to your phone!");
//     }
//     setIsLoading(false);
//   };

//   const handleVerifyOtp = async () => {
//     setIsLoading(true);
//     const { error } = await supabase.auth.verifyOtp({
//       phone,
//       token: otpToken,
//       type: "sms",
//     });
//     if (error) {
//       toast.error(error.message);
//     } else {
//       toast.success("Phone verified!");
//       navigate("/");
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden px-4">
//       {/* Background */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-coral-light rounded-full blur-3xl opacity-60" />
//         <div className="absolute bottom-20 right-10 w-96 h-96 bg-sage-light rounded-full blur-3xl opacity-50" />
//       </div>

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-md"
//       >
//         {/* Logo */}
//         <div className="text-center mb-8">
//           <a href="/" className="inline-flex items-center gap-2 mb-4">
//             <div className="w-12 h-12 gradient-hero rounded-xl flex items-center justify-center">
//               <PawPrint className="w-7 h-7 text-primary-foreground" />
//             </div>
//             <span className="text-2xl font-bold text-foreground">
//               Pet<span className="text-primary">Pal</span>
//             </span>
//           </a>
//           <p className="text-muted-foreground">
//             {mode === "login" ? "Welcome back! Sign in to your account" : 
//              mode === "signup" ? "Create your PetPal account" :
//              "Sign in with your phone number"}
//           </p>
//         </div>

//         {/* Card */}
//         <div className="bg-card rounded-2xl shadow-medium p-6 space-y-6">
//           <AnimatePresence mode="wait">
//             {mode === "otp" ? (
//               <motion.div
//                 key="otp"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 className="space-y-4"
//               >
//                 <button onClick={() => { setMode("login"); setOtpSent(false); }} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
//                   <ArrowLeft className="w-4 h-4" /> Back
//                 </button>
//                 <div className="space-y-2">
//                   <Label>Phone Number</Label>
//                   <div className="relative">
//                     <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                     <Input
//                       placeholder="+1234567890"
//                       value={phone}
//                       onChange={(e) => setPhone(e.target.value)}
//                       className="pl-10"
//                     />
//                   </div>
//                 </div>
//                 {!otpSent ? (
//                   <Button onClick={handleSendOtp} disabled={isLoading} className="w-full gradient-hero text-primary-foreground border-0">
//                     {isLoading ? "Sending..." : "Send OTP"}
//                   </Button>
//                 ) : (
//                   <>
//                     <div className="space-y-2">
//                       <Label>Enter OTP</Label>
//                       <Input
//                         placeholder="123456"
//                         value={otpToken}
//                         onChange={(e) => setOtpToken(e.target.value)}
//                         maxLength={6}
//                       />
//                     </div>
//                     <Button onClick={handleVerifyOtp} disabled={isLoading} className="w-full gradient-hero text-primary-foreground border-0">
//                       {isLoading ? "Verifying..." : "Verify OTP"}
//                     </Button>
//                   </>
//                 )}
//               </motion.div>
//             ) : (
//               <motion.form
//                 key={mode}
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 onSubmit={mode === "login" ? handleEmailLogin : handleEmailSignup}
//                 className="space-y-4"
//               >
//                 {mode === "signup" && (
//                   <div className="space-y-2">
//                     <Label>Full Name</Label>
//                     <div className="relative">
//                       <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                       <Input
//                         placeholder="Your name"
//                         value={fullName}
//                         onChange={(e) => setFullName(e.target.value)}
//                         className="pl-10"
//                         required
//                       />
//                     </div>
//                   </div>
//                 )}
//                 <div className="space-y-2">
//                   <Label>Email</Label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                     <Input
//                       type="email"
//                       placeholder="you@example.com"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       className="pl-10"
//                       required
//                     />
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Password</Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                     <Input
//                       type={showPassword ? "text" : "password"}
//                       placeholder="••••••••"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       className="pl-10 pr-10"
//                       required
//                       minLength={6}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                     >
//                       {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//                     </button>
//                   </div>
//                 </div>
//                 <Button type="submit" disabled={isLoading} className="w-full gradient-hero text-primary-foreground border-0">
//                   {isLoading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
//                 </Button>
//               </motion.form>
//             )}
//           </AnimatePresence>

//           {mode !== "otp" && (
//             <>
//               {/* Divider */}
//               <div className="relative">
//                 <div className="absolute inset-0 flex items-center">
//                   <div className="w-full border-t border-border" />
//                 </div>
//                 <div className="relative flex justify-center text-xs uppercase">
//                   <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
//                 </div>
//               </div>

//               {/* Social & OTP buttons */}
//               <div className="grid grid-cols-2 gap-3">
//                 <Button variant="outline" onClick={handleGoogleLogin} className="w-full">
//                   <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
//                     <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
//                     <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
//                     <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
//                     <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
//                   </svg>
//                   Google
//                 </Button>
//                 <Button variant="outline" onClick={() => setMode("otp")} className="w-full">
//                   <Phone className="w-4 h-4 mr-2" />
//                   Phone OTP
//                 </Button>
//               </div>

//               {/* Toggle mode */}
//               <p className="text-center text-sm text-muted-foreground">
//                 {mode === "login" ? "Don't have an account? " : "Already have an account? "}
//                 <button
//                   onClick={() => setMode(mode === "login" ? "signup" : "login")}
//                   className="text-primary font-medium hover:underline"
//                 >
//                   {mode === "login" ? "Sign Up" : "Sign In"}
//                 </button>
//               </p>
//             </>
//           )}
//         </div>
//       </motion.div>
//     </div>
//   );
// }
