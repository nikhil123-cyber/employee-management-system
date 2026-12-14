import { verifySession } from "../../../lib/session";

export async function GET() {
  const session = await verifySession();

if (!session) {
  return Response.json(
    { loggedIn: false },
    { status: 401 }
  );
}

return Response.json({
  loggedIn: true,
  userId: session.userId,
  role: session.role,
});

}
