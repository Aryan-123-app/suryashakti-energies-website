"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SpringButton from "@/components/SpringButton";
import Image from "next/image";

interface Subscriber {
  email: string;
  subscribedAt: string;
}

interface ProjectEntry {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  stats: { label: string; value: string }[];
  summary: string;
}

const TEMPLATES = [
  {
    id: "general",
    name: "General Update",
    subject: "Latest updates from Suryashakti Energies 🌞",
    content: `<h2>Powering a Greener Tomorrow</h2>
<p>Dear Valued Partner,</p>
<p>We are excited to share our latest solar achievements and project milestones with you! Thanks to your trust, we have successfully offset over 100+ tons of carbon emissions this quarter.</p>
<p>Here's what's new at Suryashakti Energies:</p>
<ul>
  <li><strong>New Industrial Installations:</strong> Read about our latest rooftop solar installation in Pune.</li>
  <li><strong>Upgraded Calculator:</strong> Estimate your solar savings with our revised 2026 tariff calculator.</li>
</ul>
<p>Ready to scale your savings? Reach out to us for a personalized review.</p>
<p>Best regards,<br/><strong>Team Suryashakti Energies</strong></p>`,
  },
  {
    id: "promo",
    name: "Special Offer",
    subject: "Monsoon Solar Discount — Save 15% on Installations! ⚡",
    content: `<h2>Exclusive Solar Offer Just for You</h2>
<p>Hello Solar Enthusiast,</p>
<p>There has never been a better time to switch to clean solar energy! For a limited time, we are offering an exclusive <strong>15% discount</strong> on all solar rooftop PV panel installations.</p>
<p><strong>Why switch now?</strong></p>
<ul>
  <li>Reduce your monthly electricity bills by up to 90%</li>
  <li>Get government subsidy benefits on residential installations</li>
  <li>Enjoy premium component warranties of up to 25 years</li>
</ul>
<p>Claim this offer today by replying to this email or calling us at +91-8446079989.</p>
<p>Stay bright,<br/><strong>Suryashakti Energies Team</strong></p>`,
  },
  {
    id: "calculator",
    name: "Solar Savings Calculator",
    subject: "How much can you save with Solar? Check in 30 seconds! 💰",
    content: `<h2>Calculate Your Solar Savings Instantly</h2>
<p>Hi there,</p>
<p>Ever wondered how much you could save by switching your home or commercial space to solar energy? Our interactive Solar Savings Calculator is now live on our website!</p>
<p>Simply enter your average monthly electricity bill and find out:</p>
<ul>
  <li>Recommended system size (in kW)</li>
  <li>Estimated payback period in years</li>
  <li>Total projected savings over 25 years</li>
</ul>
<p><a href="https://www.suryashaktienergies.com/#calculator" style="color: #0b1b44; font-weight: bold;">Click here to try the calculator now!</a></p>
<p>Best regards,<br/><strong>Suryashakti Energies</strong></p>`,
  },
];

const formatDate = (dateStr: string) => {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return dateStr;
  }
};

export default function GeneralAdminDashboard() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Storage State
  const [projects, setProjects] = useState<ProjectEntry[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  // Projects CRUD Form State
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectLocation, setProjectLocation] = useState("");
  const [projectCategory, setProjectCategory] = useState("Solar PV");
  const [projectSummary, setProjectSummary] = useState("");
  
  // Image Upload States
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [currentImageUrl, setCurrentImageUrl] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Dynamic Stats States
  // Solar PV stats
  const [pvCapacity, setPvCapacity] = useState("");
  const [pvCo2, setPvCo2] = useState("");
  const [pvGeneration, setPvGeneration] = useState("");

  // Solar WH stats
  const [whSysType, setWhSysType] = useState("");
  const [whSavings, setWhSavings] = useState("");
  const [whPayback, setWhPayback] = useState("");

  // Solar Street Light stats
  const [slLights, setSlLights] = useState("");
  const [slCoverage, setSlCoverage] = useState("");
  const [slCo2, setSlCo2] = useState("");

  // Maintenance stats
  const [maintType, setMaintType] = useState("");
  const [maintInspection, setMaintInspection] = useState("");
  const [maintCoverage, setMaintCoverage] = useState("");

  // Other / Custom stats
  const [customLabel1, setCustomLabel1] = useState("Stat 1");
  const [customVal1, setCustomVal1] = useState("");
  const [customLabel2, setCustomLabel2] = useState("Stat 2");
  const [customVal2, setCustomVal2] = useState("");
  const [customLabel3, setCustomLabel3] = useState("Stat 3");
  const [customVal3, setCustomVal3] = useState("");

  // Newsletter Form State
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [sendStatus, setSendStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [sendResult, setSendResult] = useState<{
    message: string;
    sentCount?: number;
    failedCount?: number;
    errors?: string[];
  } | null>(null);

  // Auto-calculated next Site ID
  const [nextSiteId, setNextSiteId] = useState("05");

  useEffect(() => {
    if (projects.length === 0) {
      setNextSiteId("05");
      return;
    }
    const ids = projects.map((p) => parseInt(p.id, 10)).filter((id) => !isNaN(id));
    const max = ids.length > 0 ? Math.max(...ids) : 4;
    const next = Math.max(5, max + 1);
    setNextSiteId(String(next).padStart(2, "0"));
  }, [projects]);

  // Fetch all data (projects + subscribers)
  const fetchData = async (pw: string) => {
    setLoading(true);
    setError("");

    try {
      // Authenticate & Fetch Subscribers
      const subRes = await fetch("/api/newsletter/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      const subData = await subRes.json();
      if (!subRes.ok) {
        throw new Error(subData.error || "Failed to authenticate subscribers API.");
      }

      // Fetch Projects
      const projRes = await fetch("/api/projects", { cache: "no-store" });
      const projData = await projRes.json();
      if (!projRes.ok) {
        throw new Error(projData.error || "Failed to fetch projects.");
      }

      setSubscribers(subData.subscribers || []);
      setProjects(projData.projects || []);
      setIsAuthorized(true);
      setSubject(TEMPLATES[0].subject);
      setContent(TEMPLATES[0].content);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    fetchData(password);
  };

  const handleApplyTemplate = (templateId: string) => {
    const tmpl = TEMPLATES.find((t) => t.id === templateId);
    if (tmpl) {
      setSubject(tmpl.subject);
      setContent(tmpl.content);
    }
  };

  const handleSendCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !content.trim()) {
      alert("Subject and content cannot be empty.");
      return;
    }

    if (!confirm(`Are you sure you want to send this newsletter to all ${subscribers.length} subscriber(s)?`)) {
      return;
    }

    setSendStatus("sending");
    setSendResult(null);

    try {
      const res = await fetch("/api/newsletter/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, content, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to dispatch newsletter.");
      }

      setSendStatus(data.failedCount > 0 ? "error" : "success");
      setSendResult(data);
      if (data.failedCount === 0) {
        setSubject("");
        setContent("");
      }
    } catch (err) {
      setSendStatus("error");
      setSendResult({
        message: err instanceof Error ? err.message : "An unexpected error occurred while sending.",
      });
    }
  };

  // Handle image file selection with validation
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      alert("Invalid file type. Please select a PNG or JPEG image file.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Clear selected image file or revert to current image URL
  const handleClearImage = () => {
    setImageFile(null);
    setImagePreview(currentImageUrl || "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Upload file helper
  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("password", password);

    const res = await fetch("/api/projects/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Failed to upload image file.");
    }
    return data.imagePath;
  };

  // Compile final stats array depending on Category
  const getFinalStats = () => {
    switch (projectCategory) {
      case "Solar PV":
        return [
          { label: "Capacity", value: pvCapacity || "N/A" },
          { label: "CO2 Offset", value: pvCo2 || "N/A" },
          { label: "Annual Generation", value: pvGeneration || "N/A" },
        ];
      case "Solar WH":
        return [
          { label: "System Type", value: whSysType || "N/A" },
          { label: "Savings", value: whSavings || "N/A" },
          { label: "Payback", value: whPayback || "N/A" },
        ];
      case "Solar Street Light":
        return [
          { label: "Lights Installed", value: slLights || "N/A" },
          { label: "Coverage Area", value: slCoverage || "N/A" },
          { label: "CO2 Offset", value: slCo2 || "N/A" },
        ];
      case "Maintainence":
        return [
          { label: "Service Type", value: maintType || "N/A" },
          { label: "Next Inspection", value: maintInspection || "N/A" },
          { label: "Coverage", value: maintCoverage || "N/A" },
        ];
      default:
        return [
          { label: customLabel1 || "Stat 1", value: customVal1 || "N/A" },
          { label: customLabel2 || "Stat 2", value: customVal2 || "N/A" },
          { label: customLabel3 || "Stat 3", value: customVal3 || "N/A" },
        ];
    }
  };

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjectTitle("");
    setProjectLocation("");
    setProjectCategory("Solar PV");
    setProjectSummary("");
    setImageFile(null);
    setImagePreview("");
    setCurrentImageUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";

    // Reset stats inputs
    setPvCapacity("");
    setPvCo2("");
    setPvGeneration("");
    setWhSysType("");
    setWhSavings("");
    setWhPayback("");
    setSlLights("");
    setSlCoverage("");
    setSlCo2("");
    setMaintType("");
    setMaintInspection("");
    setMaintCoverage("");
    setCustomLabel1("Stat 1");
    setCustomVal1("");
    setCustomLabel2("Stat 2");
    setCustomVal2("");
    setCustomLabel3("Stat 3");
    setCustomVal3("");
  };

  const handleCreateOrUpdateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim() || !projectLocation.trim() || !projectSummary.trim()) {
      alert("Please fill in Name, Location, and Short Description.");
      return;
    }

    setLoading(true);

    try {
      // 1. Handle image upload if a file was selected
      let finalImageUrl = currentImageUrl;
      if (imageFile) {
        finalImageUrl = await uploadImage(imageFile);
      } else if (!editingProjectId) {
        // Fallback default image for new project if no file uploaded
        finalImageUrl = "/assets/projects/projects.jpeg";
      }

      // 2. Prep data payload
      const projectData = {
        title: projectTitle.trim(),
        location: projectLocation.trim(),
        category: projectCategory,
        image: finalImageUrl,
        stats: getFinalStats(),
        summary: projectSummary.trim(),
      };

      let url = "/api/projects";
      let method = "POST";

      if (editingProjectId) {
        url = `/api/projects/${editingProjectId}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, project: projectData }),
      });

      const resData = await res.json();
      if (!res.ok) {
        throw new Error(resData.error || "Failed to save project.");
      }

      // 3. Reload list
      const listRes = await fetch("/api/projects", { cache: "no-store" });
      const listData = await listRes.json();
      if (listData.success) {
        setProjects(listData.projects);
      }

      resetProjectForm();
      alert(editingProjectId ? "Project updated successfully!" : "Project created successfully!");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save project.");
    } finally {
      setLoading(false);
    }
  };

  const handleStartEditProject = (p: ProjectEntry) => {
    resetProjectForm();
    setEditingProjectId(p.id);
    setProjectTitle(p.title);
    setProjectLocation(p.location);
    setProjectCategory(p.category);
    setProjectSummary(p.summary);
    setCurrentImageUrl(p.image);
    setImagePreview(p.image); // Displays existing image in preview

    // Map stats back
    if (p.category === "Solar PV") {
      setPvCapacity(p.stats[0]?.value || "");
      setPvCo2(p.stats[1]?.value || "");
      setPvGeneration(p.stats[2]?.value || "");
    } else if (p.category === "Solar WH") {
      setWhSysType(p.stats[0]?.value || "");
      setWhSavings(p.stats[1]?.value || "");
      setWhPayback(p.stats[2]?.value || "");
    } else if (p.category === "Solar Street Light") {
      setSlLights(p.stats[0]?.value || "");
      setSlCoverage(p.stats[1]?.value || "");
      setSlCo2(p.stats[2]?.value || "");
    } else if (p.category === "Maintainence") {
      setMaintType(p.stats[0]?.value || "");
      setMaintInspection(p.stats[1]?.value || "");
      setMaintCoverage(p.stats[2]?.value || "");
    } else {
      setProjectCategory("Other");
      setCustomLabel1(p.stats[0]?.label || "Stat 1");
      setCustomVal1(p.stats[0]?.value || "");
      setCustomLabel2(p.stats[1]?.label || "Stat 2");
      setCustomVal2(p.stats[1]?.value || "");
      setCustomLabel3(p.stats[2]?.label || "Stat 3");
      setCustomVal3(p.stats[2]?.value || "");
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm(`Are you sure you want to delete Project Site #${id}?`)) {
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const resData = await res.json();
      if (!res.ok) {
        throw new Error(resData.error || "Failed to delete project.");
      }

      setProjects(projects.filter((p) => p.id !== id));
      alert("Project deleted successfully.");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete project.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-[#0d0d3e] via-[#080825] to-[#040412] px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="font-abhaya text-[38px] tracking-wide text-brand-green lg:text-[46px] font-bold">
            Suryashakti Energies
          </h1>
          <p className="font-afacad text-[16px] tracking-[1.5px] text-white/60 uppercase">
            Unified Admin Dashboard
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isAuthorized ? (
            /* Login Form */
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md"
            >
              <h2 className="mb-6 text-center font-abhaya text-[26px]">
                Authorized Admin Login
              </h2>
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label htmlFor="pass" className="mb-2 block font-afacad text-[14px] text-white/70">
                    Enter Admin Password
                  </label>
                  <div className="relative">
                    <input
                      id="pass"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-lg border border-white/15 bg-white/10 pl-4 pr-12 py-3 font-afacad text-[16px] text-white placeholder:text-white/20 outline-none focus:border-brand-green/45 focus:ring-1 focus:ring-brand-green/30"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition focus:outline-none cursor-pointer"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.815 7.815L21 21m-3.956-3.956L14.53 14.53m-1.061-1.061a3 3 0 11-4.243-4.243m2.122 2.122l-2.122 2.122" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.644C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="rounded-lg bg-red-500/10 p-3 text-center font-afacad text-[14px] text-red-400 border border-red-500/20">
                    {error}
                  </p>
                )}

                <SpringButton
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-brand-green py-3 text-center font-afacad text-[16px] font-bold text-white hover:bg-brand-green/85 disabled:opacity-50"
                >
                  {loading ? "Authenticating..." : "Unlock Dashboard"}
                </SpringButton>
              </form>
            </motion.div>
          ) : (
            /* Unified Admin Dashboard content */
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-12"
            >
              {/* SECTION 1: Projects Management CRUD */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md">
                <div className="border-b border-white/10 pb-4 mb-6 flex items-center justify-between">
                  <h2 className="font-abhaya text-[26px] text-brand-green font-bold">
                    Projects Section
                  </h2>
                  <span className="bg-brand-blue/60 text-white/80 font-mono px-3 py-1 rounded text-xs">
                    Editing ID: Site #{editingProjectId || nextSiteId}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left Column: Form (Create/Update) */}
                  <form onSubmit={handleCreateOrUpdateProject} className="lg:col-span-6 space-y-4">
                    <h3 className="font-abhaya text-[18px] text-white/80 border-b border-white/5 pb-2">
                      {editingProjectId ? "📝 Edit Project Details" : "➕ Add New Site Project"}
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="pType" className="mb-1 block font-afacad text-[13px] text-white/60">
                          Type of System
                        </label>
                        <select
                          id="pType"
                          value={projectCategory}
                          onChange={(e) => setProjectCategory(e.target.value)}
                          className="w-full rounded-lg border border-white/15 bg-white/10 px-4 py-2 font-afacad text-[14px] text-white outline-none focus:border-brand-green/45"
                        >
                          <option value="Solar PV" className="bg-[#080825]">Solar PV</option>
                          <option value="Solar WH" className="bg-[#080825]">Solar Water Heater</option>
                          <option value="Solar Street Light" className="bg-[#080825]">Solar Street Light</option>
                          <option value="Maintainence" className="bg-[#080825]">Maintenance</option>
                          <option value="Other" className="bg-[#080825]">Other / Custom</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-afacad text-[13px] text-white/60">
                          Site Number (Auto)
                        </label>
                        <input
                          type="text"
                          value={editingProjectId || nextSiteId}
                          disabled
                          className="w-full rounded-lg border border-white/5 bg-white/5 px-3 py-2 font-mono text-[14px] text-white/50 outline-none cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="pTitle" className="mb-1 block font-afacad text-[13px] text-white/60">
                          Project Name
                        </label>
                        <input
                          id="pTitle"
                          type="text"
                          value={projectTitle}
                          onChange={(e) => setProjectTitle(e.target.value)}
                          placeholder="e.g. Industrial Rooftop"
                          className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 font-afacad text-[14px] text-white outline-none focus:border-brand-green/45"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="pLoc" className="mb-1 block font-afacad text-[13px] text-white/60">
                          Location of Site
                        </label>
                        <input
                          id="pLoc"
                          type="text"
                          value={projectLocation}
                          onChange={(e) => setProjectLocation(e.target.value)}
                          placeholder="e.g. Pune, MH"
                          className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 font-afacad text-[14px] text-white outline-none focus:border-brand-green/45"
                          required
                        />
                      </div>
                    </div>

                    {/* Site Image File Upload */}
                    <div>
                      <label htmlFor="pImgFile" className="mb-1 block font-afacad text-[13px] text-white/60">
                        Site Image Upload (PNG or JPEG only)
                      </label>
                      <input
                        id="pImgFile"
                        type="file"
                        accept="image/png, image/jpeg, image/jpg"
                        onChange={handleFileChange}
                        ref={fileInputRef}
                        className="w-full text-sm font-afacad text-white/70 file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/15 file:cursor-pointer"
                        required={!editingProjectId && !imagePreview} // Required only when creating from scratch
                      />
                      {imagePreview && (
                        <div className="mt-3 flex items-center gap-3 bg-white/5 border border-white/5 rounded-lg p-2.5 relative group">
                          <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded bg-black/10">
                            <Image
                              src={imagePreview}
                              alt="Site Preview"
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] text-white/50 truncate font-mono">
                              {imageFile ? imageFile.name : "Current Image Path:"}
                            </p>
                            <p className="text-[11px] text-brand-green truncate font-mono">
                              {imageFile ? `${(imageFile.size / 1024).toFixed(1)} KB` : currentImageUrl}
                            </p>
                          </div>
                          
                          {/* Cross button to unselect/clear image */}
                          {imageFile && (
                            <button
                              type="button"
                              onClick={handleClearImage}
                              className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition shadow-md focus:outline-none cursor-pointer"
                              title="Remove selected image"
                            >
                              <span className="text-[11px] leading-none">✕</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="pSum" className="mb-1 block font-afacad text-[13px] text-white/60">
                        Short Description
                      </label>
                      <textarea
                        id="pSum"
                        value={projectSummary}
                        onChange={(e) => setProjectSummary(e.target.value)}
                        placeholder="Brief summary of the work done at this site..."
                        rows={2}
                        className="w-full rounded-lg border border-white/15 bg-white/10 p-3 font-afacad text-[14px] text-white outline-none focus:border-brand-green/45 resize-none"
                        required
                      />
                    </div>

                    {/* DYNAMIC CARD STATS INPUTS PER SYSTEM TYPE */}
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <p className="font-afacad text-[12px] uppercase tracking-wider text-brand-green mb-3 font-semibold">
                        System specifications (Stat Cards)
                      </p>

                      {/* Dynamic inputs based on Category */}
                      {projectCategory === "Solar PV" && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">Capacity</label>
                            <input
                              type="text"
                              value={pvCapacity}
                              onChange={(e) => setPvCapacity(e.target.value)}
                              placeholder="e.g. 500 kW"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">CO2 Offset</label>
                            <input
                              type="text"
                              value={pvCo2}
                              onChange={(e) => setPvCo2(e.target.value)}
                              placeholder="e.g. 780 Tons / Yr"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">Annual Gen</label>
                            <input
                              type="text"
                              value={pvGeneration}
                              onChange={(e) => setPvGeneration(e.target.value)}
                              placeholder="e.g. 7,20,000 kWh"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                        </div>
                      )}

                      {projectCategory === "Solar WH" && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">System Type</label>
                            <input
                              type="text"
                              value={whSysType}
                              onChange={(e) => setWhSysType(e.target.value)}
                              placeholder="e.g. ETC 300 LPD"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">Savings</label>
                            <input
                              type="text"
                              value={whSavings}
                              onChange={(e) => setWhSavings(e.target.value)}
                              placeholder="e.g. Up to 70%"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">Payback</label>
                            <input
                              type="text"
                              value={whPayback}
                              onChange={(e) => setWhPayback(e.target.value)}
                              placeholder="e.g. 2.5 Years"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                        </div>
                      )}

                      {projectCategory === "Solar Street Light" && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">Lights Installed</label>
                            <input
                              type="text"
                              value={slLights}
                              onChange={(e) => setSlLights(e.target.value)}
                              placeholder="e.g. 250 +"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">Coverage Area</label>
                            <input
                              type="text"
                              value={slCoverage}
                              onChange={(e) => setSlCoverage(e.target.value)}
                              placeholder="e.g. 15+ kms"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">CO2 Offset</label>
                            <input
                              type="text"
                              value={slCo2}
                              onChange={(e) => setSlCo2(e.target.value)}
                              placeholder="e.g. 90 Tons / Yr"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                        </div>
                      )}

                      {projectCategory === "Maintainence" && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">Service Type</label>
                            <input
                              type="text"
                              value={maintType}
                              onChange={(e) => setMaintType(e.target.value)}
                              placeholder="e.g. Preventative"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">Inspection</label>
                            <input
                              type="text"
                              value={maintInspection}
                              onChange={(e) => setMaintInspection(e.target.value)}
                              placeholder="e.g. Monthly"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="bg-[#080825] p-3 rounded-lg border border-white/5">
                            <label className="text-[11px] text-white/40 block font-afacad uppercase">Coverage</label>
                            <input
                              type="text"
                              value={maintCoverage}
                              onChange={(e) => setMaintCoverage(e.target.value)}
                              placeholder="e.g. Full Site"
                              className="w-full bg-transparent border-b border-white/15 py-1 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                        </div>
                      )}

                      {projectCategory === "Other" && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3 bg-[#080825] p-2.5 rounded-lg border border-white/5">
                            <input
                              type="text"
                              value={customLabel1}
                              onChange={(e) => setCustomLabel1(e.target.value)}
                              placeholder="Stat 1 Label"
                              className="bg-transparent border-b border-white/15 text-xs font-semibold font-afacad text-white outline-none"
                            />
                            <input
                              type="text"
                              value={customVal1}
                              onChange={(e) => setCustomVal1(e.target.value)}
                              placeholder="Value"
                              className="bg-transparent border-b border-white/15 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3 bg-[#080825] p-2.5 rounded-lg border border-white/5">
                            <input
                              type="text"
                              value={customLabel2}
                              onChange={(e) => setCustomLabel2(e.target.value)}
                              placeholder="Stat 2 Label"
                              className="bg-transparent border-b border-white/15 text-xs font-semibold font-afacad text-white outline-none"
                            />
                            <input
                              type="text"
                              value={customVal2}
                              onChange={(e) => setCustomVal2(e.target.value)}
                              placeholder="Value"
                              className="bg-transparent border-b border-white/15 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3 bg-[#080825] p-2.5 rounded-lg border border-white/5">
                            <input
                              type="text"
                              value={customLabel3}
                              onChange={(e) => setCustomLabel3(e.target.value)}
                              placeholder="Stat 3 Label"
                              className="bg-transparent border-b border-white/15 text-xs font-semibold font-afacad text-white outline-none"
                            />
                            <input
                              type="text"
                              value={customVal3}
                              onChange={(e) => setCustomVal3(e.target.value)}
                              placeholder="Value"
                              className="bg-transparent border-b border-white/15 text-sm font-afacad text-accent-green outline-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 justify-end pt-2">
                      {editingProjectId && (
                        <SpringButton
                          type="button"
                          onClick={resetProjectForm}
                          className="rounded-lg bg-white/10 px-5 py-2 font-afacad text-[14px] text-white hover:bg-white/15"
                        >
                          Cancel
                        </SpringButton>
                      )}
                      <SpringButton
                        type="submit"
                        disabled={loading}
                        className="rounded-lg bg-brand-green px-6 py-2 font-afacad text-[14px] font-bold text-white hover:bg-brand-green/85"
                      >
                        {editingProjectId ? "Update Project" : "Create Project"}
                      </SpringButton>
                    </div>
                  </form>

                  {/* Right Column: List of current projects */}
                  <div className="lg:col-span-6 flex flex-col space-y-4">
                    <h3 className="font-abhaya text-[18px] text-white/80 border-b border-white/5 pb-2">
                      📁 Current Project Items ({projects.length})
                    </h3>

                    <div className="flex-1 overflow-y-auto space-y-3 max-h-[580px] pr-2 scrollbar-thin">
                      {projects.length === 0 ? (
                        <p className="text-center text-white/40 font-afacad text-[14px] mt-12">
                          No project entries found in system database.
                        </p>
                      ) : (
                        projects.map((p) => (
                          <div
                            key={p.id}
                            className="flex gap-4 rounded-xl bg-white/5 p-4 border border-white/5 hover:bg-white/10 transition"
                          >
                            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-white/10">
                              <Image
                                src={p.image}
                                alt=""
                                fill
                                className="object-cover"
                                unoptimized
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-abhaya text-[16px] text-white truncate font-bold">
                                  Site #{p.id}: {p.title}
                                </h4>
                                <span className="shrink-0 bg-brand-green/20 px-2 py-0.5 rounded text-[10px] font-bold text-brand-green uppercase tracking-wider">
                                  {p.category}
                                </span>
                              </div>
                              <p className="font-afacad text-[12px] text-white/60 mt-0.5">
                                📍 {p.location}
                              </p>
                              <p className="font-afacad text-[12px] text-white/80 line-clamp-1 mt-1">
                                {p.summary}
                              </p>
                              <div className="mt-2 flex flex-wrap gap-2">
                                {p.stats.map((stat, idx) => (
                                  <span
                                    key={idx}
                                    className="bg-white/5 px-2 py-0.5 rounded-[5px] text-[10px] text-white/60 border border-white/5"
                                  >
                                    {stat.label}: <strong className="text-accent-green">{stat.value || "N/A"}</strong>
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="flex flex-col gap-1.5 justify-center shrink-0">
                              <SpringButton
                                type="button"
                                onClick={() => handleStartEditProject(p)}
                                className="rounded bg-white/10 px-2.5 py-1 text-center text-xs font-afacad text-white hover:bg-white/20"
                              >
                                Edit
                              </SpringButton>
                              <SpringButton
                                type="button"
                                onClick={() => handleDeleteProject(p.id)}
                                className="rounded bg-red-500/20 px-2.5 py-1 text-center text-xs font-afacad text-red-400 hover:bg-red-500/35 border border-red-500/10"
                              >
                                Delete
                              </SpringButton>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 2: Newsletter Campaign */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Left: Subscriber Stats */}
                <div className="space-y-6 lg:col-span-1">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                    <h3 className="font-abhaya text-[22px] text-brand-green mb-4 font-bold">
                      Newsletter Stats
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                        <p className="font-afacad text-[12px] text-white/50">Subscribers</p>
                        <p className="font-abhaya text-[28px] font-bold text-white mt-1">
                          {subscribers.length}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                        <p className="font-afacad text-[12px] text-white/50">SMTP Status</p>
                        <p className="font-abhaya text-[18px] font-bold text-brand-green mt-2.5">
                          Active
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md h-[400px] flex flex-col">
                    <h3 className="font-abhaya text-[20px] text-brand-green mb-4 shrink-0 font-bold">
                      Subscribers ({subscribers.length})
                    </h3>
                    <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin font-mono text-[13px]">
                      {subscribers.length === 0 ? (
                        <p className="text-center text-white/40 font-afacad text-[14px] mt-8 font-sans">
                          No subscribers registered yet.
                        </p>
                      ) : (
                        subscribers.map((sub, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col rounded-lg bg-white/5 p-3 border border-white/5"
                          >
                            <span className="font-medium text-white truncate">
                              {sub.email}
                            </span>
                            <span className="text-[10px] text-white/40 mt-1">
                              Joined: {formatDate(sub.subscribedAt)}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Email Campaign Composer */}
                <div className="lg:col-span-2">
                  <form
                    onSubmit={handleSendCampaign}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <h2 className="font-abhaya text-[24px] text-brand-green font-bold">
                        Newsletter Composer
                      </h2>
                      
                      <div className="flex items-center gap-2">
                        <span className="font-afacad text-[12px] text-white/50">Templates:</span>
                        <div className="flex gap-1">
                          {TEMPLATES.map((tmpl) => (
                            <button
                              key={tmpl.id}
                              type="button"
                              onClick={() => handleApplyTemplate(tmpl.id)}
                              className="rounded bg-white/10 px-2.5 py-1 text-[11px] font-afacad text-white/80 hover:bg-brand-green hover:text-white transition cursor-pointer"
                            >
                              {tmpl.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="mb-2 block font-afacad text-[14px] text-white/70">
                        Email Subject
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Solar rooftop discounts & summer savings!"
                        className="w-full rounded-lg border border-white/15 bg-white/10 px-4 py-3 font-afacad text-[15px] text-white outline-none focus:border-brand-green/45 focus:ring-1 focus:ring-brand-green/30"
                        required
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label htmlFor="content" className="font-afacad text-[14px] text-white/70">
                          HTML Content
                        </label>
                        <span className="text-[11px] font-afacad text-white/40">
                          HTML tags are fully supported (e.g. &lt;p&gt;, &lt;h2&gt;, &lt;strong&gt;, &lt;ul&gt;)
                        </span>
                      </div>
                      <textarea
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Write your email body here in HTML..."
                        rows={12}
                        className="w-full rounded-lg border border-white/15 bg-white/10 p-4 font-mono text-[14px] leading-relaxed text-white outline-none focus:border-brand-green/45 focus:ring-1 focus:ring-brand-green/30 resize-none"
                        required
                      />
                    </div>

                    {sendStatus !== "idle" && (
                      <div className={`rounded-xl border p-4 font-afacad text-[14px] ${
                        sendStatus === "sending"
                          ? "bg-blue-500/10 border-blue-500/25 text-blue-400"
                          : sendStatus === "success"
                          ? "bg-green-500/10 border-green-500/25 text-green-400"
                          : "bg-red-500/10 border-red-500/25 text-red-400"
                      }`}>
                        <p className="font-bold">
                          {sendStatus === "sending" && "📤 Dispatched Campaign..."}
                          {sendStatus === "success" && "✅ Newsletter Dispatched Successfully!"}
                          {sendStatus === "error" && "⚠️ Dispatch Finished with Warnings/Errors"}
                        </p>
                        {sendResult && (
                          <div className="mt-2 space-y-1 text-[13px]">
                            <p>{sendResult.message}</p>
                            {sendResult.sentCount !== undefined && (
                              <p>
                                Sent count: <span className="font-bold">{sendResult.sentCount}</span>
                                {sendResult.failedCount !== undefined && (
                                  <> | Failed count: <span className="font-bold text-red-400">{sendResult.failedCount}</span></>
                                )}
                              </p>
                            )}
                            {sendResult.errors && sendResult.errors.length > 0 && (
                              <div className="mt-2 rounded bg-black/35 p-2 font-mono text-[11px] text-red-300 max-h-24 overflow-y-auto">
                                {sendResult.errors.map((err, idx) => (
                                  <p key={idx}>{err}</p>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex justify-end">
                      <SpringButton
                        type="submit"
                        disabled={sendStatus === "sending" || subscribers.length === 0}
                        className="rounded-lg bg-linear-to-r from-[#0baa0e] to-brand-green px-8 py-3 font-afacad text-[16px] font-bold text-white hover:bg-brand-green/85 disabled:opacity-40"
                      >
                        {sendStatus === "sending" ? "Sending Campaign..." : "Send to All Subscribers"}
                      </SpringButton>
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
