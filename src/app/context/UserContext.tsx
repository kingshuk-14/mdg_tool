import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "admin" | "bom-user" | "material-user" | "vendor-user";

export interface AppUser {
  id: string;
  name: string;
  initials: string;
  role: UserRole;
  roleLabel: string;
  avatarColor: string;
}

export const ALL_USERS: AppUser[] = [
  { id: "1", name: "John Doe",    initials: "JD", role: "admin",         roleLabel: "Admin",          avatarColor: "bg-[#007AC2]" },
  { id: "2", name: "Sarah Jones", initials: "SJ", role: "bom-user",      roleLabel: "BOM User",       avatarColor: "bg-indigo-600" },
  { id: "3", name: "Mike Kumar",  initials: "MK", role: "material-user", roleLabel: "Material User",  avatarColor: "bg-purple-600" },
  { id: "4", name: "Priya Lal",   initials: "PL", role: "vendor-user",   roleLabel: "Vendor User",    avatarColor: "bg-teal-600"   },
];

interface UserContextValue {
  currentUser: AppUser;
  setCurrentUser: (user: AppUser) => void;
  hasAccess: (allowedRoles: UserRole[]) => boolean;
}

const UserContext = createContext<UserContextValue>({
  currentUser: ALL_USERS[0],
  setCurrentUser: () => {},
  hasAccess: () => true,
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AppUser>(ALL_USERS[0]);

  const hasAccess = (allowedRoles: UserRole[]) => {
    return allowedRoles.includes(currentUser.role);
  };

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, hasAccess }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
