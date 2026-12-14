export const ROLES = {
  ADMIN: "Admin",
  HR: "HR",
  EMPLOYEE: "Employee",
};

export const PERMISSIONS = {
  Admin: [
    "view_dashboard",
    "view_employees",
    "add_employee",
    "edit_employee",
    "delete_employee",
    "manage_departments",
    "manage_roles",
  ],

  HR: [
    "view_dashboard",
    "view_employees",
    "add_employee",
    "edit_employee",
    "manage_departments",
  ],

  Employee: [
    "view_dashboard",
    "view_employees",
  ],
};
export function hasPermission(role, permission) {
  return PERMISSIONS[role]?.includes(permission) ?? false;
}