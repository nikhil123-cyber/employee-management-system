import { verifySession } from "./session";
import { hasPermission } from "./roles";

export async function authorize(permission) {
  const session = await verifySession();

  if (!session) {
    return {
      authorized: false,
      status: 401,
      message: "Unauthorized: Please log in",
    };
  }
const allowed = hasPermission(session.role, permission);

if (!allowed) {
  return {
    authorized: false,
    status: 403,
    message: "Forbidden: You don't have permission",
  };
}
return {
  authorized: true,
  session,
};

}