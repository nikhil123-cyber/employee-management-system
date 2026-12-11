import pool from "../../../lib/db";
import bcrypt from "bcryptjs";

export async function POST(request) {

try{

    const body = await request.json();

const { name, email, password } = body;

if (!name || !email || !password) {
  return Response.json(
    { message: "All fields are required" },
    { status: 400 }
  );
}

const [existingUsers] = await pool.execute(
  "SELECT id FROM users WHERE email = ?",
  [email]
);

if (existingUsers.length > 0) {
  return Response.json(
    { message: "Email already registered" },
    { status: 409 }
  );
}

const hashedPassword = await bcrypt.hash(password, 10);

await pool.execute(
  "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
  [name, email, hashedPassword]
);

return Response.json(
  { message: "Registration successful!" },
  { status: 201 }
);


} catch (error) {
  console.error("Registration error:", error);

  return Response.json(
    { message: "Something went wrong during registration" },
    { status: 500 }
  );
}

}