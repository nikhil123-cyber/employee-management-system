import pool from "../../../lib/db";
import { authorize } from "../../../lib/authorize";

export async function GET() {

  const auth = await authorize("view_employees");

if (!auth.authorized) {
  return Response.json(
    { message: auth.message },
    { status: auth.status }
  );
}

  const [employees] = await pool.execute(`
    SELECT
      employees.id,
      employees.name,
      departments.name AS department,
      employees.position
    FROM employees
    JOIN departments
      ON employees.department_id = departments.id
    ORDER BY employees.id DESC
  `);

  return Response.json({ employees });
}


export async function POST(request) {
 
 const auth = await authorize("add_employee");

if (!auth.authorized) {
  return Response.json(
    { message: auth.message },
    { status: auth.status }
  );
}

  const { name, department, position } = await request.json();

  if (!name?.trim() || !department?.trim() || !position?.trim()) {
    return Response.json(
      { message: "Please fill in all employee details." },
      { status: 400 }
    );
  }

  const [departments] = await pool.execute(
    "SELECT id FROM departments WHERE name = ?",
    [department]
  );

  if (departments.length === 0) {
    return Response.json(
      { message: "Department not found." },
      { status: 404 }
    );
  }

  const [result] = await pool.execute(
    "INSERT INTO employees (name, department_id, position) VALUES (?, ?, ?)",
    [name.trim(), departments[0].id, position.trim()]
  );

  return Response.json(
    {
      message: "Employee added successfully!",
      employeeId: result.insertId,
    },
    { status: 201 }
  );
}


export async function PUT(request) {
  
    const auth = await authorize("edit_employee");

if (!auth.authorized) {
  return Response.json(
    { message: auth.message },
    { status: auth.status }
  );
}

  const { id, name, department, position } = await request.json();

  if (!id || !name?.trim() || !department?.trim() || !position?.trim()) {
    return Response.json(
      { message: "Please fill in all employee details." },
      { status: 400 }
    );
  }

  const [departments] = await pool.execute(
    "SELECT id FROM departments WHERE name = ?",
    [department]
  );

  if (departments.length === 0) {
    return Response.json(
      { message: "Department not found." },
      { status: 404 }
    );
  }

  const [result] = await pool.execute(
    "UPDATE employees SET name = ?, department_id = ?, position = ? WHERE id = ?",
    [name.trim(), departments[0].id, position.trim(), id]
  );

  if (result.affectedRows === 0) {
    return Response.json(
      { message: "Employee not found." },
      { status: 404 }
    );
  }

  return Response.json({
    message: "Employee updated successfully!",
  });
}



export async function DELETE(request) {
 
    const auth = await authorize("delete_employee");

if (!auth.authorized) {
  return Response.json(
    { message: auth.message },
    { status: auth.status }
  );
}

  const { id } = await request.json();

  if (!id) {
    return Response.json(
      { message: "Employee ID is required." },
      { status: 400 }
    );
  }

  const [result] = await pool.execute(
    "DELETE FROM employees WHERE id = ?",
    [id]
  );

  if (result.affectedRows === 0) {
    return Response.json(
      { message: "Employee not found." },
      { status: 404 }
    );
  }

  return Response.json({
    message: "Employee deleted successfully!",
  });
}