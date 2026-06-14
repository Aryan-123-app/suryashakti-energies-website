import { NextResponse } from "next/server";
import { updateProject, deleteProject } from "@/lib/projects";

// PUT /api/projects/[id] - Updates a project
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    const { id } = params;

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

    const success = updateProject(id, project);
    if (!success) {
      return NextResponse.json(
        { error: "Failed to update project. Project ID not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project updated successfully.",
    });
  } catch (error) {
    console.error("PUT projects API failure:", error);
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 },
    );
  }
}

// DELETE /api/projects/[id] - Deletes a project
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    const { id } = params;

    const body = await request.json();
    const { password } = body;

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

    const success = deleteProject(id);
    if (!success) {
      return NextResponse.json(
        { error: "Failed to delete project. Project ID not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE projects API failure:", error);
    return NextResponse.json(
      { error: "Failed to delete project." },
      { status: 500 },
    );
  }
}
