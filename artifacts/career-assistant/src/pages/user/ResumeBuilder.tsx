import { useState } from "react";
import { UserSidebar } from "../../components/layout/UserSidebar";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { useToast } from "../../components/ui/use-toast";
import { improveResumeSection } from "../../api/resumeApi";
import { 
  Plus, 
  Trash2, 
  Wand2, 
  Download, 
  LayoutTemplate,
  Loader2,
  ChevronRight,
  ChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ResumeBuilder() {
  const { toast } = useToast();
  
  const [personalInfo, setPersonalInfo] = useState({
    fullName: "Alex Developer",
    email: "alex@example.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexdev",
    summary: "Passionate software engineer with 5 years of experience building scalable web applications. Strong focus on React, TypeScript, and modern frontend architecture."
  });

  const [experience, setExperience] = useState([
    {
      id: 1,
      company: "Tech Solutions Inc.",
      role: "Senior Frontend Engineer",
      startDate: "2021-03",
      endDate: "Present",
      description: "Led a team of 4 developers to rebuild the core dashboard application using React and Tailwind CSS. Improved page load performance by 40% and increased user engagement by 25%. Implemented robust CI/CD pipelines.",
      isOpen: true,
      isImproving: false
    }
  ]);

  const [education, setEducation] = useState([
    {
      id: 1,
      school: "University of Technology",
      degree: "B.S. Computer Science",
      year: "2019",
      isOpen: true
    }
  ]);

  const [certifications, setCertifications] = useState([
    {
      id: 1,
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      year: "2023",
      isOpen: true
    }
  ]);

  const [skills, setSkills] = useState("JavaScript, TypeScript, React, Next.js, Node.js, HTML, CSS, Tailwind, Git, AWS");

  const [activeTemplate, setActiveTemplate] = useState<'modern' | 'classic'>('modern');

  // Handlers for dynamic lists
  const addExperience = () => {
    setExperience([...experience, {
      id: Date.now(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      description: "",
      isOpen: true,
      isImproving: false
    }]);
  };

  const removeExperience = (id: number) => {
    setExperience(experience.filter(exp => exp.id !== id));
  };

  const toggleExperience = (id: number) => {
    setExperience(experience.map(exp => 
      exp.id === id ? { ...exp, isOpen: !exp.isOpen } : exp
    ));
  };

  const updateExperience = (id: number, field: string, value: string) => {
    setExperience(experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  // Handlers for education
  const addEducation = () => {
    setEducation([...education, { id: Date.now(), school: "", degree: "", year: "", isOpen: true }]);
  };

  const removeEducation = (id: number) => {
    setEducation(education.filter(edu => edu.id !== id));
  };

  const toggleEducation = (id: number) => {
    setEducation(education.map(edu => edu.id === id ? { ...edu, isOpen: !edu.isOpen } : edu));
  };

  const updateEducation = (id: number, field: string, value: string) => {
    setEducation(education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu));
  };

  // Handlers for certifications
  const addCertification = () => {
    setCertifications([...certifications, { id: Date.now(), name: "", issuer: "", year: "", isOpen: true }]);
  };

  const removeCertification = (id: number) => {
    setCertifications(certifications.filter(cert => cert.id !== id));
  };

  const toggleCertification = (id: number) => {
    setCertifications(certifications.map(cert => cert.id === id ? { ...cert, isOpen: !cert.isOpen } : cert));
  };

  const updateCertification = (id: number, field: string, value: string) => {
    setCertifications(certifications.map(cert => cert.id === id ? { ...cert, [field]: value } : cert));
  };

  const handleImproveContent = async (id: number, currentText: string) => {
    if (!currentText) return;
    
    // Set loading state
    setExperience(experience.map(exp => 
      exp.id === id ? { ...exp, isImproving: true } : exp
    ));

    try {
      const response = await improveResumeSection('experience', currentText);
      
      // Update with improved text
      setExperience(experience.map(exp => 
        exp.id === id ? { ...exp, description: response.improvedContent, isImproving: false } : exp
      ));
      
      toast({ title: "AI Improvement Applied", description: "Your bullet points have been optimized." });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to connect to AI service." });
      setExperience(experience.map(exp => 
        exp.id === id ? { ...exp, isImproving: false } : exp
      ));
    }
  };

  return (
    <div className="flex h-screen bg-muted/30 overflow-hidden">
      <UserSidebar />
      
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Side - Editor */}
        <div className="w-full md:w-1/2 lg:w-5/12 border-r border-border overflow-y-auto bg-background p-6">
          <div className="mb-6 flex justify-between items-center sticky top-0 bg-background/95 backdrop-blur z-10 py-2 border-b">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Resume Builder</h1>
              <p className="text-sm text-muted-foreground">Fill in details or use AI to generate.</p>
            </div>
          </div>

          <div className="space-y-8 pb-20">
            {/* Personal Info Section */}
            <section>
              <h2 className="text-lg font-bold border-b pb-2 mb-4 flex items-center gap-2 text-primary">
                Personal Information
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2">
                  <Label>Full Name</Label>
                  <Input value={personalInfo.fullName} onChange={(e) => setPersonalInfo({...personalInfo, fullName: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <Label>Email</Label>
                  <Input type="email" value={personalInfo.email} onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <Label>Phone</Label>
                  <Input value={personalInfo.phone} onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <Label>Location</Label>
                  <Input value={personalInfo.location} onChange={(e) => setPersonalInfo({...personalInfo, location: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <Label>LinkedIn / Portfolio URL</Label>
                  <Input value={personalInfo.linkedin} onChange={(e) => setPersonalInfo({...personalInfo, linkedin: e.target.value})} />
                </div>
                <div className="space-y-1.5 col-span-2">
                  <Label>Professional Summary</Label>
                  <Textarea 
                    rows={4} 
                    value={personalInfo.summary} 
                    onChange={(e) => setPersonalInfo({...personalInfo, summary: e.target.value})}
                  />
                </div>
              </div>
            </section>

            {/* Experience Section */}
            <section>
              <div className="flex justify-between items-center border-b pb-2 mb-4">
                <h2 className="text-lg font-bold text-primary">Work Experience</h2>
                <Button variant="outline" size="sm" onClick={addExperience}>
                  <Plus size={16} className="mr-1" /> Add
                </Button>
              </div>

              <div className="space-y-4">
                {experience.map((exp, index) => (
                  <Card key={exp.id} className="overflow-hidden shadow-sm">
                    <div 
                      className="bg-muted/50 px-4 py-3 flex justify-between items-center cursor-pointer border-b"
                      onClick={() => toggleExperience(exp.id)}
                    >
                      <div className="flex items-center gap-2 font-medium">
                        {exp.isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        {exp.role || 'New Role'} {exp.company && `at ${exp.company}`}
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={(e) => { e.stopPropagation(); removeExperience(exp.id); }}>
                        <Trash2 size={16} />
                      </Button>
                    </div>
                    
                    {exp.isOpen && (
                      <CardContent className="p-4 pt-4 grid grid-cols-2 gap-4 bg-card">
                        <div className="space-y-1.5">
                          <Label>Job Title</Label>
                          <Input value={exp.role} onChange={(e) => updateExperience(exp.id, 'role', e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <Label>Company</Label>
                          <Input value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <Label>Start Date</Label>
                          <Input type="month" value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <Label>End Date (or Present)</Label>
                          <Input type="text" placeholder="e.g. Present" value={exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} />
                        </div>
                        <div className="space-y-1.5 col-span-2 relative">
                          <div className="flex justify-between items-end mb-1.5">
                            <Label>Description / Achievements</Label>
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              className="h-7 text-xs font-medium bg-secondary/50 text-primary hover:bg-secondary"
                              onClick={() => handleImproveContent(exp.id, exp.description)}
                              disabled={exp.isImproving || !exp.description}
                            >
                              {exp.isImproving ? <Loader2 size={14} className="animate-spin mr-1.5" /> : <Wand2 size={14} className="mr-1.5" />}
                              Improve with AI
                            </Button>
                          </div>
                          <Textarea 
                            rows={5} 
                            value={exp.description} 
                            onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                            className={exp.isImproving ? "opacity-50" : ""}
                          />
                        </div>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </section>

            {/* Education Section */}
            <section>
              <div className="flex justify-between items-center border-b pb-2 mb-4">
                <h2 className="text-lg font-bold text-primary">Education</h2>
                <Button variant="outline" size="sm" onClick={addEducation}>
                  <Plus size={16} className="mr-1" /> Add
                </Button>
              </div>

              <div className="space-y-4">
                {education.map((edu) => (
                  <Card key={edu.id} className="overflow-hidden shadow-sm">
                    <div
                      className="bg-muted/50 px-4 py-3 flex justify-between items-center cursor-pointer border-b"
                      onClick={() => toggleEducation(edu.id)}
                    >
                      <div className="flex items-center gap-2 font-medium">
                        {edu.isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        {edu.degree || 'New Degree'} {edu.school && `at ${edu.school}`}
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={(e) => { e.stopPropagation(); removeEducation(edu.id); }}>
                        <Trash2 size={16} />
                      </Button>
                    </div>

                    {edu.isOpen && (
                      <CardContent className="p-4 pt-4 grid grid-cols-2 gap-4 bg-card">
                        <div className="space-y-1.5">
                          <Label>School</Label>
                          <Input value={edu.school} onChange={(e) => updateEducation(edu.id, 'school', e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <Label>Degree</Label>
                          <Input value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <Label>Year</Label>
                          <Input value={edu.year} onChange={(e) => updateEducation(edu.id, 'year', e.target.value)} />
                        </div>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </section>

            {/* Certifications Section */}
            <section>
              <div className="flex justify-between items-center border-b pb-2 mb-4">
                <h2 className="text-lg font-bold text-primary">Certifications</h2>
                <Button variant="outline" size="sm" onClick={addCertification}>
                  <Plus size={16} className="mr-1" /> Add
                </Button>
              </div>

              <div className="space-y-4">
                {certifications.map((cert) => (
                  <Card key={cert.id} className="overflow-hidden shadow-sm">
                    <div
                      className="bg-muted/50 px-4 py-3 flex justify-between items-center cursor-pointer border-b"
                      onClick={() => toggleCertification(cert.id)}
                    >
                      <div className="flex items-center gap-2 font-medium">
                        {cert.isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        {cert.name || 'New Certification'} {cert.issuer && `- ${cert.issuer}`}
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={(e) => { e.stopPropagation(); removeCertification(cert.id); }}>
                        <Trash2 size={16} />
                      </Button>
                    </div>

                    {cert.isOpen && (
                      <CardContent className="p-4 pt-4 grid grid-cols-2 gap-4 bg-card">
                        <div className="space-y-1.5">
                          <Label>Certification Name</Label>
                          <Input value={cert.name} onChange={(e) => updateCertification(cert.id, 'name', e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <Label>Issuer</Label>
                          <Input value={cert.issuer} onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <Label>Year</Label>
                          <Input value={cert.year} onChange={(e) => updateCertification(cert.id, 'year', e.target.value)} />
                        </div>
                      </CardContent>
                    )}
                  </Card>
                ))}
                {certifications.length === 0 && (
                  <p className="text-sm text-muted-foreground">No certifications added yet.</p>
                )}
              </div>
            </section>

            {/* Skills Section */}
            <section>
              <h2 className="text-lg font-bold border-b pb-2 mb-4 text-primary">Skills</h2>
              <div className="space-y-1.5">
                <Label>Comma separated list</Label>
                <Textarea 
                  rows={3} 
                  value={skills} 
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g. JavaScript, Project Management, Agile..."
                />
              </div>
            </section>
          </div>
        </div>

        {/* Right Side - Preview */}
        <div className="w-full md:w-1/2 lg:w-7/12 bg-muted/30 p-6 flex flex-col h-full overflow-hidden">
          {/* Toolbar */}
          <div className="flex justify-between items-center mb-6 bg-background p-3 rounded-xl border shadow-sm shrink-0">
            <div className="flex items-center gap-2">
              <LayoutTemplate size={20} className="text-muted-foreground" />
              <div className="flex bg-muted rounded-lg p-1">
                <button 
                  className={cn("px-3 py-1 text-sm rounded-md font-medium transition-colors", activeTemplate === 'modern' ? "bg-background shadow text-foreground" : "text-muted-foreground")}
                  onClick={() => setActiveTemplate('modern')}
                >
                  Modern
                </button>
                <button 
                  className={cn("px-3 py-1 text-sm rounded-md font-medium transition-colors", activeTemplate === 'classic' ? "bg-background shadow text-foreground" : "text-muted-foreground")}
                  onClick={() => setActiveTemplate('classic')}
                >
                  Classic
                </button>
              </div>
            </div>
            <Button>
              <Download size={16} className="mr-2" /> Download PDF
            </Button>
          </div>

          {/* A4 Paper Preview Container */}
          <div className="flex-1 overflow-auto flex justify-center pb-12">
            <div className="w-full max-w-[800px] min-h-[1056px] bg-white shadow-xl rounded-sm border p-12 transition-all">
              
              {/* Actual Resume Content - Rendered based on template */}
              {activeTemplate === 'modern' ? (
                <div className="text-gray-800 text-sm">
                  {/* Modern Header */}
                  <div className="border-b-2 border-gray-900 pb-6 mb-6 flex flex-col md:flex-row justify-between items-end gap-4">
                    <div>
                      <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">{personalInfo.fullName || "Your Name"}</h1>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-gray-600 font-medium">
                        {personalInfo.email && <span>{personalInfo.email}</span>}
                        {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                        {personalInfo.location && <span>• {personalInfo.location}</span>}
                      </div>
                      {personalInfo.linkedin && <div className="text-blue-600 mt-1">{personalInfo.linkedin}</div>}
                    </div>
                  </div>

                  {/* Summary */}
                  {personalInfo.summary && (
                    <div className="mb-6">
                      <p className="leading-relaxed">{personalInfo.summary}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                      {/* Experience */}
                      <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-1">Experience</h2>
                      <div className="space-y-6">
                        {experience.map(exp => (
                          <div key={exp.id}>
                            <div className="flex justify-between items-baseline mb-1">
                              <h3 className="font-bold text-gray-900 text-base">{exp.role}</h3>
                              <span className="text-gray-500 font-medium text-xs whitespace-nowrap ml-4">
                                {exp.startDate} {exp.endDate && `- ${exp.endDate}`}
                              </span>
                            </div>
                            <div className="text-gray-600 font-medium mb-2">{exp.company}</div>
                            <p className="whitespace-pre-wrap text-gray-700 leading-relaxed text-sm">
                              {exp.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-8">
                      {/* Skills */}
                      <div>
                        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-1">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                          {skills.split(',').map((skill, i) => skill.trim() && (
                            <span key={i} className="bg-gray-100 text-gray-800 px-2 py-1 rounded-md text-xs font-semibold">
                              {skill.trim()}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Education */}
                      <div>
                        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-1">Education</h2>
                        {education.map(edu => (
                          <div key={edu.id} className="mb-3">
                            <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                            <div className="text-gray-600">{edu.school}</div>
                            <div className="text-gray-500 text-xs">{edu.year}</div>
                          </div>
                        ))}
                      </div>

                      {/* Certifications */}
                      {certifications.length > 0 && (
                        <div>
                          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-1">Certifications</h2>
                          {certifications.map(cert => (
                            <div key={cert.id} className="mb-3">
                              <h3 className="font-bold text-gray-900">{cert.name}</h3>
                              <div className="text-gray-600">{cert.issuer}</div>
                              <div className="text-gray-500 text-xs">{cert.year}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-gray-800 text-[11pt] font-serif">
                  {/* Classic Header */}
                  <div className="text-center border-b border-gray-400 pb-4 mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2 font-sans">{personalInfo.fullName || "Your Name"}</h1>
                    <div className="text-gray-600">
                      {[personalInfo.location, personalInfo.phone, personalInfo.email, personalInfo.linkedin].filter(Boolean).join(" | ")}
                    </div>
                  </div>

                  {/* Summary */}
                  {personalInfo.summary && (
                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 mb-2 uppercase font-sans tracking-widest">Professional Summary</h2>
                      <p className="leading-relaxed">{personalInfo.summary}</p>
                    </div>
                  )}

                  {/* Experience */}
                  <div className="mb-6">
                    <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 mb-3 uppercase font-sans tracking-widest">Experience</h2>
                    <div className="space-y-4">
                      {experience.map(exp => (
                        <div key={exp.id}>
                          <div className="flex justify-between font-bold text-gray-900">
                            <span>{exp.company}</span>
                            <span>{exp.startDate} - {exp.endDate || 'Present'}</span>
                          </div>
                          <div className="italic text-gray-800 mb-2">{exp.role}</div>
                          <p className="whitespace-pre-wrap text-gray-700 leading-relaxed pl-4 border-l-2 border-gray-200">
                            {exp.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div className="mb-6">
                    <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 mb-3 uppercase font-sans tracking-widest">Education</h2>
                    {education.map(edu => (
                      <div key={edu.id} className="flex justify-between mb-2">
                        <div>
                          <div className="font-bold text-gray-900">{edu.school}</div>
                          <div className="italic">{edu.degree}</div>
                        </div>
                        <div className="font-bold">{edu.year}</div>
                      </div>
                    ))}
                  </div>

                  {/* Certifications */}
                  {certifications.length > 0 && (
                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 mb-3 uppercase font-sans tracking-widest">Certifications</h2>
                      {certifications.map(cert => (
                        <div key={cert.id} className="flex justify-between mb-2">
                          <div>
                            <div className="font-bold text-gray-900">{cert.name}</div>
                            <div className="italic">{cert.issuer}</div>
                          </div>
                          <div className="font-bold">{cert.year}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Skills */}
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 mb-2 uppercase font-sans tracking-widest">Skills</h2>
                    <p className="leading-relaxed">{skills}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
