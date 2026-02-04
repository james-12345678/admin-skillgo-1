import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "@/components/Logo";
import { LogOut, Briefcase, Plus } from "lucide-react";

interface Mentee {
  id: string;
  name: string;
  email: string;
  progress: number;
  activeProjects: number;
}

interface Project {
  id: string;
  menteeId: string;
  title: string;
  goal: string;
  scope: string;
  aiTools: string[];
  status: "active" | "completed";
}

const sampleMentees: Mentee[] = [
  {
    id: "1",
    name: "Alex Thompson",
    email: "alex@example.com",
    progress: 75,
    activeProjects: 2,
  },
  {
    id: "2",
    name: "Maya Patel",
    email: "maya@example.com",
    progress: 60,
    activeProjects: 1,
  },
  {
    id: "3",
    name: "Liam Murphy",
    email: "liam@example.com",
    progress: 45,
    activeProjects: 1,
  },
];

const sampleProjects: Project[] = [
  {
    id: "1",
    menteeId: "1",
    title: "Build ML Pipeline",
    goal: "Create end-to-end ML pipeline",
    scope: "Data preprocessing, model training, evaluation",
    aiTools: ["TensorFlow", "PyTorch"],
    status: "active",
  },
  {
    id: "2",
    menteeId: "1",
    title: "API Development",
    goal: "Build RESTful API",
    scope: "Design and implement REST endpoints",
    aiTools: ["Claude", "GitHub Copilot"],
    status: "active",
  },
  {
    id: "3",
    menteeId: "2",
    title: "Web Scraper",
    goal: "Extract data from websites",
    scope: "Build scalable scraper with error handling",
    aiTools: ["ChatGPT", "Gemini"],
    status: "active",
  },
];

export default function MentorDashboard() {
  const navigate = useNavigate();
  const [mentees] = useState<Mentee[]>(sampleMentees);
  const [projects] = useState<Project[]>(sampleProjects);
  const [selectedMentee, setSelectedMentee] = useState<Mentee | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: "",
    goal: "",
    scope: "",
    aiTools: "",
  });

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const menteeProjects = selectedMentee
    ? projects.filter((p) => p.menteeId === selectedMentee.id)
    : [];

  const handleAssignProject = () => {
    if (projectForm.title && projectForm.goal && projectForm.scope) {
      // In a real app, this would save to backend
      setProjectForm({ title: "", goal: "", scope: "", aiTools: "" });
      setShowProjectModal(false);
      alert("Project assigned successfully!");
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container flex h-16 items-center justify-between">
          <Logo size="sm" />
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </header>

      <div className="container py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome, Mentor</h1>
          <p className="text-muted-foreground">Guide your mentees through their learning journey</p>
        </div>

        {selectedMentee ? (
          // Mentee Details View
          <div className="bg-background rounded-lg border border-border p-8">
            <button
              onClick={() => setSelectedMentee(null)}
              className="mb-6 text-sm text-primary hover:text-primary/80 transition-colors"
            >
              ← Back to Mentees
            </button>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {selectedMentee.name}
              </h2>
              <p className="text-muted-foreground mb-6">{selectedMentee.email}</p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Progress</p>
                  <div className="flex items-end gap-2">
                    <p className="text-3xl font-bold text-primary">
                      {selectedMentee.progress}%
                    </p>
                    <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${selectedMentee.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Active Projects</p>
                  <p className="text-3xl font-bold text-accent">
                    {selectedMentee.activeProjects}
                  </p>
                </div>
              </div>

              {/* Assign Project Button */}
              <button
                onClick={() => setShowProjectModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors mb-6"
              >
                <Plus className="h-5 w-5" />
                Assign New Project
              </button>
            </div>

            {/* Projects List */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Active Projects
              </h3>
              <div className="space-y-4">
                {menteeProjects.length > 0 ? (
                  menteeProjects.map((project) => (
                    <div
                      key={project.id}
                      className="p-6 rounded-lg border border-border bg-muted/30 hover:border-primary/50 transition-colors"
                    >
                      <h4 className="font-bold text-foreground mb-3">{project.title}</h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Goal</p>
                          <p className="text-sm text-foreground">{project.goal}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Scope</p>
                          <p className="text-sm text-foreground">{project.scope}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground mb-2">AI Tools</p>
                        <div className="flex flex-wrap gap-2">
                          {project.aiTools.map((tool) => (
                            <span
                              key={tool}
                              className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm">
                    No active projects. Click "Assign New Project" to get started.
                  </p>
                )}
              </div>
            </div>

            {/* Assign Project Modal */}
            {showProjectModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                <div className="bg-background rounded-lg border border-border p-8 max-w-md w-full">
                  <h2 className="text-xl font-bold text-foreground mb-6">
                    Assign Project to {selectedMentee.name}
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Project Title
                      </label>
                      <input
                        type="text"
                        value={projectForm.title}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, title: e.target.value })
                        }
                        placeholder="e.g. Build ML Pipeline"
                        className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Goal
                      </label>
                      <textarea
                        value={projectForm.goal}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, goal: e.target.value })
                        }
                        placeholder="What should they accomplish?"
                        rows={3}
                        className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Scope
                      </label>
                      <textarea
                        value={projectForm.scope}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, scope: e.target.value })
                        }
                        placeholder="What areas should they cover?"
                        rows={3}
                        className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Recommended AI Tools
                      </label>
                      <input
                        type="text"
                        value={projectForm.aiTools}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, aiTools: e.target.value })
                        }
                        placeholder="e.g. ChatGPT, Claude, GitHub Copilot (comma separated)"
                        className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setShowProjectModal(false)}
                        className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleAssignProject}
                        className="flex-1 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
                      >
                        Assign
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          // Mentees List View
          <>
            <div className="text-sm text-muted-foreground mb-6">
              You have <span className="font-bold text-foreground">{mentees.length}</span>{" "}
              active mentees
            </div>

            <div className="space-y-4">
              {mentees.map((mentee) => (
                <div
                  key={mentee.id}
                  onClick={() => setSelectedMentee(mentee)}
                  className="bg-background rounded-lg border border-border p-6 hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-foreground mb-1">
                        {mentee.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{mentee.email}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMentee(mentee);
                      }}
                      className="px-4 py-2 text-sm bg-primary/10 text-primary rounded hover:bg-primary/20 transition-colors whitespace-nowrap"
                    >
                      View Details
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex-1 mr-6">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs text-muted-foreground">Progress</p>
                        <p className="text-sm font-bold text-primary">{mentee.progress}%</p>
                      </div>
                      <div className="h-2 bg-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${mentee.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Active Projects</p>
                      <p className="text-lg font-bold text-accent">
                        {mentee.activeProjects}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
