import pool from "../../../lib/db";

export async function GET() {
  try {
    const connection = await pool.getConnection();

    connection.release();

    return Response.json({
      message: "MySQL connected successfully!"
    });

  } catch (error) {
    console.error("MySQL Error:", error);

    return Response.json(
      { message: "Database connection failed" },
      { status: 500 }
    );
  }
}
