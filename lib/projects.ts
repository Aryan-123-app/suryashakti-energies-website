import fs from "fs";
import path from "path";

export interface ProjectEntry {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  stats: { label: string; value: string }[];
  summary: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");

const DEFAULT_PROJECTS: ProjectEntry[] = [
  {
    id: "01",
    title: "Industrial Rooftop Solar Project",
    location: "Ahmedabad , Gujrat",
    category: "Solar PV",
    image: "/assets/projects/project 1.jpeg",
    stats: [
      { label: "Capacity", value: "500 kW" },
      { label: "CO2 Offset", value: "780 Tons / Year" },
      { label: "Annual Generation", value: "7,20,000 kWh" },
    ],
    summary:
      "Large-scale industrial rooftop installation delivering clean power and significant cost savings for manufacturing operations.",
  },
  {
    id: "02",
    title: "Solar Street Light Installation",
    location: "Indore , Madhya Pradhesh",
    category: "Solar Street Light",
    image: "/assets/projects/project 2.jpeg",
    stats: [
      { label: "Lights Installed", value: "250 +" },
      { label: "CO2 Offset", value: "90 Tons / Year" },
      { label: "Coverage Area", value: "15+ kms" },
    ],
    summary:
      "Autonomous solar street lighting across municipal roads—improving safety with zero grid dependency.",
  },
  {
    id: "03",
    title: "House SWH Installation",
    location: "Jaipur , Rajasthan",
    category: "Solar WH",
    image: "/assets/projects/project 3.jpeg",
    stats: [
      { label: "System Type", value: "ETC 300 LPD" },
      { label: "Savings", value: "Up to 70%" },
      { label: "Payback", value: "2.5 Years" },
    ],
    summary:
      "Residential solar water heating delivering reliable hot water with dramatically reduced electricity bills.",
  },
  {
    id: "04",
    title: "Community Solar Power Plant",
    location: "Pune , Maharashtra",
    category: "Solar PV",
    image: "/assets/projects/project 4.jpeg",
    stats: [
      { label: "Capacity", value: "150 kW" },
      { label: "Homes Powered", value: "120+" },
      { label: "CO2 Offset", value: "180 Tons / Year" },
    ],
    summary:
      "Shared community solar plant empowering neighborhoods with affordable, clean energy access.",
  },
  {
    id: "05",
    title: "Government Building Solar Installation",
    location: "Lucknow , Uttar Pradesh",
    category: "Solar PV",
    image: "/assets/projects/project 5.jpeg",
    stats: [
      { label: "Capacity", value: "200 kW" },
      { label: "CO2 Offset", value: "320 Tons / Year" },
      { label: "Annual Generation", value: "3,00,000 kWh" },
    ],
    summary:
      "Government facility solar deployment supporting public-sector sustainability and energy independence goals.",
  },
];

function ensureStorage() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(PROJECTS_FILE)) {
      fs.writeFileSync(
        PROJECTS_FILE,
        JSON.stringify(DEFAULT_PROJECTS, null, 2),
        "utf-8"
      );
    }
  } catch (error) {
    console.error("Failed to initialize project storage:", error);
  }
}

export function getProjects(): ProjectEntry[] {
  ensureStorage();
  try {
    const data = fs.readFileSync(PROJECTS_FILE, "utf-8");
    return JSON.parse(data) as ProjectEntry[];
  } catch (error) {
    console.error("Failed to read projects:", error);
    return DEFAULT_PROJECTS;
  }
}

export function saveProjects(projects: ProjectEntry[]): boolean {
  ensureStorage();
  try {
    fs.writeFileSync(
      PROJECTS_FILE,
      JSON.stringify(projects, null, 2),
      "utf-8"
    );
    return true;
  } catch (error) {
    console.error("Failed to save projects:", error);
    return false;
  }
}

export function addProject(project: Omit<ProjectEntry, "id">): ProjectEntry | null {
  const projects = getProjects();
  
  // Calculate next ID starting from 5 (if list is empty, next is 05, otherwise maxId + 1)
  const numericIds = projects
    .map((p) => parseInt(p.id, 10))
    .filter((id) => !isNaN(id));
  
  const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 4;
  const nextId = Math.max(5, maxId + 1);
  const nextIdStr = String(nextId).padStart(2, "0");

  const newProject: ProjectEntry = {
    id: nextIdStr,
    ...project,
  };

  projects.push(newProject);
  const success = saveProjects(projects);
  return success ? newProject : null;
}

export function updateProject(id: string, updatedFields: Omit<ProjectEntry, "id">): boolean {
  const projects = getProjects();
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return false;

  projects[index] = {
    id,
    ...updatedFields,
  };

  return saveProjects(projects);
}

export function deleteProject(id: string): boolean {
  const projects = getProjects();
  const filtered = projects.filter((p) => p.id !== id);
  if (filtered.length === projects.length) return false;

  return saveProjects(filtered);
}
