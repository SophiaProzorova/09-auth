"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { checkSession, getMe, logout } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";

const privateRoutes = ["/profile", "/notes"];
const publicRoutes = ["/sign-in", "/sign-up"];

type AuthProviderProps = {
  children: React.ReactNode;
};

const AuthProvider = ({ children }: AuthProviderProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const clearIsAuthenticated = useAuthStore(
    (state) => state.clearIsAuthenticated
  );
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const verifySession = async () => {
      let blockRender = false;
      setIsChecking(true);
      const isPrivateRoute = privateRoutes.some((route) =>
        pathname.startsWith(route)
      );
      const isPublicRoute = publicRoutes.some((route) =>
        pathname.startsWith(route)
      );

      try {
        const session = await checkSession();
        if (session.success) {
          const user = await getMe();
          if (!isMounted) return;
          setUser(user);
          if (isPublicRoute) {
            router.replace("/profile");
          }
          return;
        }

        if (!isMounted) return;
        clearIsAuthenticated();
        if (isPrivateRoute) {
          await logout().catch(() => undefined);
          router.replace("/sign-in");
          blockRender = true;
          return;
        }
      } finally {
        if (isMounted && !blockRender) {
          setIsChecking(false);
        }
      }
    };

    verifySession();
    return () => {
      isMounted = false;
    };
  }, [pathname, router, setUser, clearIsAuthenticated]);

  if (isChecking) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
};

export default AuthProvider;
