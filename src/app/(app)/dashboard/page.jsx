import { createClient } from "@/lib/supabase-server";
import { requireOnboardedUser } from "@/lib/auth-server";
import { getLocalDateString, getGreeting } from "@/lib/date";
import { fetchDashboardData } from "@/data/remote/dashboardRemoteData";
import DashboardClient from "@/components/dasboard/DashboardClient";
import GoalCard from "@/components/goals/goalCard/GoalCard";
import SignOutButton from "@/components/ui/Reusable/SignOutButton";
import Link from "next/link";
import ErrorMessage from "@/components/ui/Reusable/ErrorMessage";

// Always render fresh — goals and check-ins change frequently
export const dynamic = "force-dynamic";

export default async function DashboardHome() {
 
  const user = await requireOnboardedUser();
  const supabase = await createClient();

  const today = getLocalDateString();

const {
  habits,
  goals,
  checkedIds,
  goalsError,
  habitsError
} = await fetchDashboardData(supabase, user.id, today);

if (habitsError) {
 return <ErrorMessage message="Failed to load habits data, please reload the page" />;
}

if (goalsError) {
  return <ErrorMessage message="Failed to load goals data, please reload the page" />;
}

  return (
    <div className="px-4 pt-10 pb-6 flex flex-col gap-6 mx-auto max-w-6xl sm:px-6 lg:px-8">
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <p className="text-[10px] font-bold text-bento-muted leading-none uppercase tracking-widest">{getGreeting()}</p>
          <h1 className="text-2xl font-black text-bento-text mt-1.5 leading-none tracking-tight">
            {user.user_metadata?.name ?? "Let's get to work."}
          </h1>
        </div>
        <SignOutButton />
      </div>

      {/* Unified Interactive Client Section */}
      <DashboardClient
        userId={user.id}
        initialHabits={habits ?? []}
        initialCheckedIds={checkedIds}
      />

      {goals && goals.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-bento-text">
              Active goals
            </h2>
            <div className="flex items-center gap-2">
              <Link
                href="/goals/new"
                className="flex items-center justify-center p-1 rounded-md text-bento-muted hover:text-stryde-primary hover:bg-bento-border transition-all"
                aria-label="Create a goal"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </Link>
              <Link href="/goals" className="text-xs text-stryde-primary">
                See all
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {goals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} goalsError={goalsError} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
