import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "@/components/Logo";
import { LogOut, Plus, Users } from "lucide-react";

interface Mentor {
  id: string;
  name: string;
  email: string;
  specialization: string;
  students: number;
}

const sampleMentors: Mentor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@skillgo.com",
    specialization: "AI & Machine Learning",
    students: 12,
  },
  {
    id: "2",
    name: "James Chen",
    email: "james.chen@skillgo.com",
    specialization: "Web Development",
    students: 8,
  },
  {
    id: "3",
    name: "Maria Garcia",
    email: "maria.garcia@skillgo.com",
    specialization: "Data Science",
    students: 15,
  },
  {
    id: "4",
    name: "Ahmed Hassan",
    email: "ahmed.hassan@skillgo.com",
    specialization: "Cloud Architecture",
    students: 10,
  },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [mentors, setMentors] = useState<Mentor[]>(sampleMentors);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMentor, setNewMentor] = useState({ name: "", email: "", specialization: "" });

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const handleAddMentor = () => {
    if (newMentor.name && newMentor.email && newMentor.specialization) {
      const mentor: Mentor = {
        id: (mentors.length + 1).toString(),
        ...newMentor,
        students: 0,
      };
      setMentors([...mentors, mentor]);
      setNewMentor({ name: "", email: "", specialization: "" });
      setShowAddModal(false);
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
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome, Super Admin
          </h1>
          <p className="text-muted-foreground">Manage mentors and track student progress</p>
        </div>

        {selectedMentor ? (
          // Mentor Details View
          <div className="bg-background rounded-lg border border-border p-8">
            <button
              onClick={() => setSelectedMentor(null)}
              className="mb-6 text-sm text-primary hover:text-primary/80 transition-colors"
            >
              ← Back to Mentors
            </button>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {selectedMentor.name}
              </h2>
              <p className="text-muted-foreground mb-4">{selectedMentor.specialization}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">{selectedMentor.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Active Students</p>
                  <p className="text-2xl font-bold text-primary">{selectedMentor.students}</p>
                </div>
              </div>
            </div>

            {/* Students List */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Mentees
              </h3>
              <div className="space-y-2">
                {Array.from({ length: selectedMentor.students }).map((_, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-lg border border-border hover:bg-primary/5 transition-colors cursor-pointer"
                  >
                    <p className="font-medium text-foreground">
                      Student {i + 1} - {selectedMentor.name.split(" ")[0]}'s Mentee
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Active on projects • Progressing well
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          // Mentors List View
          <>
            {/* Add Mentor Button */}
            <div className="mb-8">
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Plus className="h-5 w-5" />
                Add Mentor
              </button>
            </div>

            {/* Mentors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mentors.map((mentor) => (
                <div
                  key={mentor.id}
                  onClick={() => setSelectedMentor(mentor)}
                  className="bg-background rounded-lg border border-border p-6 hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer"
                >
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {mentor.name}
                  </h3>
                  <p className="text-sm text-accent font-medium mb-3">
                    {mentor.specialization}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">{mentor.email}</p>

                  <div className="flex items-end justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">Active Students</p>
                      <p className="text-2xl font-bold text-primary">{mentor.students}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMentor(mentor);
                      }}
                      className="px-4 py-2 text-sm bg-primary/10 text-primary rounded hover:bg-primary/20 transition-colors"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Mentor Modal */}
            {showAddModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                <div className="bg-background rounded-lg border border-border p-8 max-w-md w-full">
                  <h2 className="text-xl font-bold text-foreground mb-6">Add New Mentor</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={newMentor.name}
                        onChange={(e) =>
                          setNewMentor({ ...newMentor, name: e.target.value })
                        }
                        placeholder="Dr. John Doe"
                        className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={newMentor.email}
                        onChange={(e) =>
                          setNewMentor({ ...newMentor, email: e.target.value })
                        }
                        placeholder="john@example.com"
                        className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Specialization
                      </label>
                      <input
                        type="text"
                        value={newMentor.specialization}
                        onChange={(e) =>
                          setNewMentor({ ...newMentor, specialization: e.target.value })
                        }
                        placeholder="e.g. AI & Machine Learning"
                        className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setShowAddModal(false)}
                        className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleAddMentor}
                        className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                      >
                        Add Mentor
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
