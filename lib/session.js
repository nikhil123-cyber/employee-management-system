import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(
  process.env.SESSION_SECRET
);
export async function createSession(userId, role,rememberMe) {
  const token = await new SignJWT({ userId,role })

  .setProtectedHeader({ alg: "HS256" })
  .setIssuedAt()
  .setExpirationTime("7d")
  .sign(secret);

  const cookieStore = await cookies();

  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(rememberMe && { maxAge: 7 * 24 * 60 * 60 }),
  });
}


export async function verifySession() {
  const cookieStore = await cookies();

  const token = cookieStore.get("session")?.value;
  if (!token) {
  return null;
}

try {
  const { payload } = await jwtVerify(token, secret);

  if (!payload.userId  || !payload.role) {
  return null;
}

return {
  userId: payload.userId,
   role: payload.role,
};

} catch (error) {
  return null;
}

}

export async function deleteSession() {
  const cookieStore = await cookies();

  cookieStore.delete("session");
}



