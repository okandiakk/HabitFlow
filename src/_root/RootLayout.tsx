import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import { useAuthStatus } from "@/hooks/useAuthStatus";
import Topbar from "@/components/shared/Topbar";
import Bottombar from "@/components/shared/Bottombar";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import NavigationLinks from "@/components/shared/NavigationLinks";
import type { Habit } from "@/types";
import { dataService } from "@/services/dataService";

export interface RootLayoutContext {
  habits: Habit[];
  setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
  isLoading: boolean;
}

const ProtectedRootLayout = () => {
  const { user, isAuthenticated, loading: authLoading } = useAuthStatus();

  const [habits, setHabits] = useState<Habit[]>([]);
  const [habitsLoading, setHabitsLoading] = useState(true);

  useEffect(() => {
    const loadHabits = async () => {
      if (!user) {
        setHabits([]);
        setHabitsLoading(false);
        return;
      }

      try {
        const savedHabits = await dataService.getHabits(user.uid);
        setHabits(savedHabits);
      } catch (e) {
        console.error("Помилка завантаження звичок:", e);
      } finally {
        setHabitsLoading(false); // 🔑 КРИТИЧНО
      }
    };

    if (!authLoading) {
      loadHabits();
    }
  }, [authLoading, user]);

  if (authLoading || habitsLoading) {
    return <LoadingSpinner message="Перевірка авторизації..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Topbar />

      <main className="pt-28">
        <div className="mx-auto text-center">
          <NavigationLinks />

          <div className="w-full sm:w-[90%] text-start p-6 m-auto">
            <Outlet
              context={{
                habits,
                setHabits,
                isLoading: habitsLoading,
              }}
            />
          </div>
        </div>
      </main>

      <Bottombar />
    </div>
  );
};

export default ProtectedRootLayout;
