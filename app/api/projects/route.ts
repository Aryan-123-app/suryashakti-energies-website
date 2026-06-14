import { NextResponse } from "next/server";
import { getProjects, addProject } from "@/lib/projects";

export const dynamic = "force-dynamic";

// GET /api/projects - Returns list of all projects
export async function GET() {
  try {
    const projects = getProjects();
    return NextResponse.json({
      success: true,
      projects,
    });
  } catch (error) {
    console.error("GET projects API failure:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects." },
      { status: 500 },
    );
  }
}

// POST /api/projects - Creates a new project
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { password, project } = body;

    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) {
      return NextResponse.json(
        { error: "Admin password is not set on the server." },
        { status: 500 },
      );
    }

    if (!password || password !== adminPassword) {
      return NextResponse.json(
        { error: "Unauthorized. Invalid password." },
        { status: 401 },
      );
    }

    if (!project || !project.title || !project.location || !project.category) {
      return NextResponse.json(
        { error: "Missing required project fields (title, location, category)." },
        { status: 400 },
      );
    }

    const newProject = addProject(project);
    if (!newProject) {
      return NextResponse.json(
        { error: "Failed to save the new project." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      project: newProject,
    });
  } catch (error) {
    console.error("POST projects API failure:", error);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 },
    );
  }
}
