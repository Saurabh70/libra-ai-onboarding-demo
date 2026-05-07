export const timeline = [
  {
    id: "d1-am",
    day: 1,
    time: "8:30 AM",
    channel: "Slack DM",
    title: "Welcome message + first-day checklist",
    message:
      "Welcome to the team, Priya! Your manager Vikram is expecting you at 10 AM. Team lunch at 12:30. Your buddy Rahul (@rahul) will walk you through tools at 3 PM. Here's your checklist — let me know if anything is missing.",
    interactive: false,
  },
  {
    id: "d1-pm",
    day: 1,
    time: "5:00 PM",
    channel: "Slack DM",
    title: "End-of-day check-in",
    message: "How was your first day? Anything blocking you for tomorrow?",
    interactive: true,
  },
  {
    id: "d3",
    day: 3,
    time: "10:00 AM",
    channel: "Slack DM",
    title: "Training progress nudge",
    message:
      "You've started Security 101 — nice. Code of Conduct is up next, takes about 30 min. Want me to block 30 min on your calendar?",
    interactive: false,
  },
  {
    id: "d7",
    day: 7,
    time: "3:00 PM",
    channel: "Slack DM",
    title: "Day 7 satisfaction survey",
    message:
      "It's been a week. On a scale of 1–5, how is the experience so far? Anything you'd change about the setup?",
    interactive: false,
  },
  {
    id: "d14",
    day: 14,
    time: "9:00 AM",
    channel: "Slack DM (manager)",
    title: "Nudge Vikram for biweekly 1:1",
    message:
      "Hey Vikram — Priya is at Day 14. Suggest scheduling a longer 1:1 this week to talk projects + feedback. Free slots: Wed 11 AM, Thu 4 PM.",
    interactive: false,
  },
  {
    id: "d30",
    day: 30,
    time: "11:00 AM",
    channel: "Email + Slack",
    title: "Completion survey + HR report",
    message:
      "Onboarding wrap-up — quick 5-question survey, then I'll share a report with HR covering training completion, buddy check-ins, and overall NPS.",
    interactive: false,
  },
];

export const priyaInteraction = {
  user: "I can't access GitHub.",
  steps: [
    {
      kind: "tool",
      tool: "Jira",
      label: "get_ticket_status",
      input: "JIRA-891",
      output: "status: Open · GitHub provisioning still pending with IT",
    },
    {
      kind: "tool",
      tool: "Slack",
      label: "send_dm",
      input: "@it-admin",
      output: "Priya's GitHub access is overdue. Ticket JIRA-891. Can you fast-track?",
    },
    {
      kind: "reply",
      from: "Libra",
      message:
        "I've checked — your IT ticket is still open. I've flagged it with the IT admin and asked them to fast-track GitHub access. I'll update you the moment it's through.",
    },
  ],
};
