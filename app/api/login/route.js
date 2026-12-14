import pool from "../../../lib/db";
import bcrypt from "bcryptjs";
import { createSession } from "../../../lib/session";

export async function POST(request) {
  try {
    const body = await request.json();

    const { email, password, rememberMe } = body;


        if (!email || !password) {
      return Response.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

        const [users] = await pool.execute(
      "SELECT id, name, email, password , role FROM users WHERE email = ?",
      [email]
    );

        if (users.length === 0) {
      return Response.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

        const user = users[0];

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

        if (!passwordMatch) {
      return Response.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }
      await createSession(user.id,user.role, rememberMe);
        return Response.json({
      message: "Login successful!",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  }
  catch(error){ console.error("Login error:", error);

    return Response.json(
      { message: "Something went wrong during login" },
      { status: 500 }
    );
}
}