// ============================================================
// Scolding / Roast Messages — shown when habits are missed
// ============================================================

export const ROAST_MESSAGES = [
  "You skipped leg day AND your reading habit? Incredible.",
  "Your consistency is fighting for its life.",
  "Future you is deeply disappointed.",
  "0 discipline detected. Please reinstall.",
  "Your habits called. They miss you.",
  "A goldfish has more follow-through than this.",
  "Wow. Just… wow.",
  "Even your excuses are getting lazy.",
  "Your streak died so you didn't have to. But here we are.",
  "This is not the villain origin story we asked for.",
  "Day 1. Again. Classic.",
  "The gym sent their condolences.",
  "You've unlocked the 'Not Today' achievement. Congrats, I guess.",
  "Somewhere, a motivational poster just sighed.",
  "You can't spell 'discipline' without 'die' — just saying.",
  "Your future self is writing an angry letter.",
  "Three missed habits. A new personal worst. Respect, honestly.",
  "The only thing consistent here is your inconsistency.",
  "You set the bar on the floor and still tripped over it.",
  "This is why we can't have nice streaks.",
  "Historical data shows: you do this every week. Every. Week.",
  "Your habit tracker is considering therapy.",
  "404: Effort Not Found.",
  "Science says it takes 66 days to build a habit. You're on day -3.",
  "Bold strategy. Let's see if it pays off. Narrator: It did not.",
];

export const MILD_ROASTS = [
  "Could be better.",
  "Almost. But not quite.",
  "Room for improvement.",
  "Is that all you've got?",
  "Your potential disagrees with your performance.",
];

export const CELEBRATION_MESSAGES = [
  "ACTUALLY did it. We're shocked.",
  "Look who showed up! 🔥",
  "Streak intact. Character: developing.",
  "The habit gods are pleased.",
  "This is what we like to see! Keep it up!",
  "You're not a quitter today. Bold choice.",
  "Respect. Now don't ruin it tomorrow.",
];

export const STREAK_MILESTONES: Record<number, string> = {
  3:  "3 days! A baby streak. Don't kill it.",
  7:  "One week! Your ancestors would be proud.",
  14: "Two weeks! You're actually doing it.",
  21: "21 days! Habit formation unlocked 🧠",
  30: "30 day streak! You're built different.",
  60: "60 days. Certified disciplined human.",
  100: "100 DAYS. You are a MACHINE. 🤖🔥",
};

export const EMPTY_STATE_MESSAGES = [
  "No habits yet. How very on-brand.",
  "Add a habit and maybe — just maybe — you'll do it.",
  "The void stares back. Add a habit.",
  "Zero habits, zero excuses needed. Enjoy it while it lasts.",
];

/** Returns a random message from an array */
export const randomFrom = <T,>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];
