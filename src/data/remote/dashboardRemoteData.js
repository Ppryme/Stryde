import { fetchActiveDailyHabits } from "@/data/remote/habitRemoteData";
import { fetchActiveGoals } from "@/data/remote/goalRemoteData";



export async function fetchDashboardData(supabase, userId, today) {

  const [
    habitsResult,
    { data: checkIns, error: checkInsError },
    goalsResult,
  ] = await Promise.all([
    fetchActiveDailyHabits(supabase, userId)
      .then((data) => ({ data, error: null }))
      .catch((error) => ({ data: null, error })),

    supabase
      .from("check_ins")
      .select("habit_id, completed")
      .eq("user_id", userId)
      .eq("date", today),

    fetchActiveGoals(supabase, userId)
      .then((data) => ({ data, error: null }))
      .catch((error) => ({ data: null, error })),
  ]);

  const { data: habits, error: habitsError } = habitsResult;
  const { data: goals, error: goalsError } = goalsResult;

  if (habitsError) {
    console.error("Error loading active habits on dashboard:", habitsError); 
  }

  if (checkInsError) {
    console.error("Error loading check-ins on dashboard:", checkInsError);
    
  }

  if (goalsError) {
    console.error("Error loading active goals on dashboard:", goalsError);
   
  }

  const checkedIds = (checkIns ?? [])
    .filter((c) => c.completed)
    .map((c) => c.habit_id);

  return {
  habits: habits ?? [],
  habitsError,
  goals: goals ?? [],
  goalsError,
  checkedIds,
  };
}