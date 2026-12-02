"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import OnboardingProgress from "@/components/onboarding/Onboa..Progress";
import OnboardingIntroSlides from "@/components/onboarding/Onboa..IntroSlides";
import HabitSetupStep from "@/components/onboarding/HabitSetupStep";
import GoalSetupStep from "@/components/onboarding/GoalSetupStep";
import OnboardingNavigation from "@/components/onboarding/Onboa..Navigation";
import { SLIDES, STEP_HABITS } from "@/scripts/onboa..Constants";

const stepMotion = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.3 },
};

export default function OnboardingShell({ form, loading, onFinish }) {
  const {
    step,
    error,
    goBack,
    goNext,
    habitsList,
    addHabitInput,
    removeHabitInput,
    updateHabitField,
    goalTitle,
    setGoalTitle,
    goalTargetDate,
    setGoalTargetDate,
    goalTasks,
    addGoalTask,
    removeGoalTask,
    updateGoalTask,
  } = form;

  const isSlide = step < STEP_HABITS;

  function renderStep() {
    if (isSlide) {
      return (
        <motion.div
          key={`slide-${step}`}
          {...stepMotion}
          className="flex flex-col items-center text-center w-full"
        >
          <OnboardingIntroSlides slide={SLIDES[step]} />
        </motion.div>
      );
    }

    if (step === STEP_HABITS) {
      return (
        <motion.div
          key="habit-builder"
          {...stepMotion}
          className="flex flex-col gap-5 w-full text-left"
        >
          <HabitSetupStep
            habitsList={habitsList}
            onAdd={addHabitInput}
            onRemove={removeHabitInput}
            onUpdate={updateHabitField}
          />
        </motion.div>
      );
    }

    return (
      <motion.div
        key="goal-builder"
        {...stepMotion}
        className="flex flex-col gap-5 w-full text-left"
      >
        <GoalSetupStep
          goalTitle={goalTitle}
          onGoalTitleChange={setGoalTitle}
          goalTargetDate={goalTargetDate}
          onGoalTargetDateChange={setGoalTargetDate}
          goalTasks={goalTasks}
          onAddTask={addGoalTask}
          onRemoveTask={removeGoalTask}
          onUpdateTask={updateGoalTask}
        />
      </motion.div>
    );
  }

  return (
    <div
      className={`min-h-dvh flex flex-col px-4 py-6 sm:px-6 sm:py-10 mx-auto justify-between bg-bento-bg transition-all duration-300 ${
        isSlide ? "max-w-xl lg:max-w-4xl" : "max-w-xl"
      }`}
    >
      {/* Header: back arrow + progress */}
      <div className="relative flex items-center justify-center mb-6 w-full min-h-10 max-w-xl mx-auto">
        {step > 0 && (
          <button
            onClick={goBack}
            className="absolute left-0 p-2 text-bento-muted hover:text-bento-text transition-colors rounded-xl hover:bg-bento-card border border-bento-border flex items-center justify-center"
            aria-label="Go back"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        <OnboardingProgress step={step} />
      </div>

      {/* Main container */}
      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
      </div>

      <OnboardingNavigation
        step={step}
        error={error}
        loading={loading}
        goalTitle={goalTitle}
        onContinue={goNext}
        onFinish={onFinish}
      />
    </div>
  );
}