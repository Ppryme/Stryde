// Mockup images
import dashboardMockup from "@/assets/images/dashboard-mockup.png";
import checkinMockup from "@/assets/images/checkin-mockup.png";
import goalsMockup from "@/assets/images/goals-mockup.png";
import analyticsMockup from "@/assets/images/analytics-mockup.png";

import dashboardDesktop from "@/assets/images/desktop-image-dashboard.png";
import checkinDesktop from "@/assets/images/checkin-image.png";
import goalsDesktop from "@/assets/images/desktop-image-goals.png";
import analyticsDesktop from "@/assets/images/desktop-image-analytics.png";

// Step indexes: 0-3 slides, 4 habit builder, 5 goal builder
export const STEP_HABITS = 4;
export const STEP_GOAL = 5;
export const TOTAL_STEPS = 6;
export const STEP_INDICES = Array.from({ length: TOTAL_STEPS }, (_, i) => i);

export const SLIDES = [
  {
    title: "Track Your Progress",
    description: "Build habits every day and watch your consistency grow.",
    phoneImage: dashboardMockup,
    desktopImage: dashboardDesktop,
  },
  {
    title: "Daily Check-ins",
    description: "One tap every day keeps your streak alive.",
    phoneImage: checkinMockup,
    desktopImage: checkinDesktop,
  },
  {
    title: "Goals",
    description: "Break big goals into small daily tasks.",
    phoneImage: goalsMockup,
    desktopImage: goalsDesktop,
  },
  {
    title: "Analytics",
    description: "Stay motivated with visual progress and streaks.",
    phoneImage: analyticsMockup,
    desktopImage: analyticsDesktop,
  },
];

export const DEFAULT_HABITS = [
  { id: "h-0", name: "Read 10 pages", category: "learning", frequency: "daily" },
  { id: "h-1", name: "Morning stretch", category: "fitness", frequency: "daily" },
];

export const HABIT_FREQUENCIES = ["daily", "weekly"];