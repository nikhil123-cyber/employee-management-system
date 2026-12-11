import pool from "../../../lib/db";
import { verifySession } from "../../../lib/session";


export async function GET() {
  const session = await verifySession();

  if (!session) {
    return Response.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  const [departments] = await pool.execute(
    "SELECT * FROM departments ORDER BY id DESC"
  );

  return Response.json({ departments });

}

export async function POST(request) {
  const session = await verifySession();

  if (!session) {
    return Response.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  const body = await request.json();
  const { name } = body;

  if (!name || !name.trim()) {
    return Response.json(
      { message: "Department name is required" },
      { status: 400 }
    );
  }

try {
  const [result] = await pool.execute(
    "INSERT INTO departments (name) VALUES (?)",
    [name.trim()]
  );

  return Response.json(
    {
      message: "Department added successfully!",
      departmentId: result.insertId,
    },
    { status: 201 }
  );
} catch (error) {
  if (error.code === "ER_DUP_ENTRY") {
    return Response.json(
      { message: "Department already exists" },
      { status: 409 }
    );
  }

  console.error("Department error:", error);

  return Response.json(
    { message: "Failed to add department" },
    { status: 500 }
  );
}

  
}