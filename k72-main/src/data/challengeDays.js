
/*
 * ABTalks — 60 Day Challenge
 * ==========================
 *
 * One object = one challenge day.
 *
 * Keep the structure consistent because both:
 *
 *   /dashboard
 *   /day/:n
 *
 * will consume this data.
 */

export const challengeDays = [
  {
    day: 1,
    title: "Build your first challenge page",
    brief:
      "Create a simple personal challenge page that introduces what you are building for the next 60 days.",
    checklist: [
      "Create the page structure",
      "Add your name and challenge goal",
      "Make the page responsive",
      "Push your first GitHub commit",
    ],
    estMinutes: 45,
    resources: [
      {
        label: "Git basics",
        url: "https://docs.github.com/en/get-started",
      },
    ],
  },

  {
    day: 2,
    title: "Build a responsive profile card",
    brief:
      "Create a responsive profile card containing your name, role, skills and a short introduction.",
    checklist: [
      "Create the profile card",
      "Add your skills",
      "Make it responsive",
      "Push your changes",
    ],
    estMinutes: 45,
    resources: [],
  },

  {
    day: 3,
    title: "Build a navigation system",
    brief:
      "Create a clean navigation bar that works across mobile and desktop screens.",
    checklist: [
      "Create navigation links",
      "Add active navigation state",
      "Handle mobile layout",
      "Test the navigation",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 4,
    title: "Build a form with validation",
    brief:
      "Create a useful form and validate the user's input before allowing submission.",
    checklist: [
      "Create the form",
      "Add required fields",
      "Show validation errors",
      "Handle successful submission",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 5,
    title: "Build a reusable card component",
    brief:
      "Create a reusable card component that can display different types of content.",
    checklist: [
      "Create the reusable component",
      "Add configurable content",
      "Use it in multiple places",
      "Keep the component responsive",
    ],
    estMinutes: 45,
    resources: [],
  },

  {
    day: 6,
    title: "Build a searchable list",
    brief:
      "Create a list of items and allow users to search through them instantly.",
    checklist: [
      "Create the item list",
      "Add a search input",
      "Filter the list",
      "Show an empty state",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 7,
    title: "Build a progress tracker",
    brief:
      "Create a visual progress tracker that shows how far a user has moved toward a goal.",
    checklist: [
      "Display progress",
      "Add percentage completion",
      "Add visual progress feedback",
      "Handle zero progress",
    ],
    estMinutes: 45,
    resources: [],
  },

  {
    day: 8,
    title: "Build a responsive dashboard",
    brief:
      "Create a dashboard that organizes important information into clear sections.",
    checklist: [
      "Create dashboard sections",
      "Add summary statistics",
      "Make the layout responsive",
      "Add useful empty states",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 9,
    title: "Build a dark mode interface",
    brief:
      "Design a polished dark interface with readable typography and clear visual hierarchy.",
    checklist: [
      "Create the dark theme",
      "Define background and surface colors",
      "Check text contrast",
      "Test the interface on mobile",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 10,
    title: "Build a notification system",
    brief:
      "Create reusable notification messages for success, warning and error states.",
    checklist: [
      "Create notification component",
      "Add success state",
      "Add error state",
      "Add dismiss behaviour",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 11,
    title: "Build an API-powered list",
    brief:
      "Fetch data from an API and display the results in a clean interface.",
    checklist: [
      "Create the API request",
      "Display returned data",
      "Add loading state",
      "Add error state",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 12,
    title: "Design a rate limiter",
    brief:
      "Implement a basic token-bucket rate limiter middleware for an Express route.",
    checklist: [
      "Track requests per IP",
      "Return 429 when exceeded",
      "Add a short test script",
      "Document how the limiter works",
    ],
    estMinutes: 60,
    resources: [
      {
        label: "Express documentation",
        url: "https://expressjs.com/",
      },
      {
        label: "GitHub discussion",
        url: "https://github.com/",
      },
    ],
  },

  {
    day: 13,
    title: "Build an authentication flow",
    brief:
      "Create a basic authentication flow with login, logout and protected content.",
    checklist: [
      "Create login UI",
      "Handle authentication state",
      "Protect private content",
      "Add logout behaviour",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 14,
    title: "Build a protected API route",
    brief:
      "Create an API endpoint that only authenticated users can access.",
    checklist: [
      "Create the route",
      "Add authentication middleware",
      "Reject unauthorized requests",
      "Test both cases",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 15,
    title: "Build a reusable modal",
    brief:
      "Create an accessible modal that can display information or confirm an action.",
    checklist: [
      "Create modal component",
      "Add open and close behaviour",
      "Handle escape key",
      "Make it mobile friendly",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 16,
    title: "Build a file upload interface",
    brief:
      "Create a file upload experience with file selection, validation and feedback.",
    checklist: [
      "Add file picker",
      "Validate file type",
      "Show selected file",
      "Handle invalid files",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 17,
    title: "Build an image preview system",
    brief:
      "Allow users to preview an image before submitting it.",
    checklist: [
      "Select an image",
      "Generate a preview",
      "Handle invalid images",
      "Add remove option",
    ],
    estMinutes: 45,
    resources: [],
  },

  {
    day: 18,
    title: "Build pagination",
    brief:
      "Create pagination for a list containing more items than can fit on one page.",
    checklist: [
      "Split items into pages",
      "Add previous and next controls",
      "Show current page",
      "Disable unavailable controls",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 19,
    title: "Build a sortable table",
    brief:
      "Create a data table that allows users to sort its rows.",
    checklist: [
      "Create table",
      "Add sortable columns",
      "Show sorting direction",
      "Handle empty data",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 20,
    title: "Build a command palette",
    brief:
      "Create a keyboard-friendly command palette for quickly navigating an application.",
    checklist: [
      "Create command list",
      "Add keyboard shortcut",
      "Add search",
      "Allow command selection",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 21,
    title: "Build a REST API",
    brief:
      "Create a small REST API with routes for creating, reading, updating and deleting data.",
    checklist: [
      "Create GET route",
      "Create POST route",
      "Create PUT route",
      "Create DELETE route",
    ],
    estMinutes: 90,
    resources: [],
  },

  {
    day: 22,
    title: "Connect a database",
    brief:
      "Connect your backend to a database and persist application data.",
    checklist: [
      "Create database connection",
      "Create data model",
      "Store records",
      "Read stored records",
    ],
    estMinutes: 90,
    resources: [],
  },

  {
    day: 23,
    title: "Build a CRUD interface",
    brief:
      "Create an interface that allows users to create, read, update and delete records.",
    checklist: [
      "Create records",
      "Display records",
      "Edit records",
      "Delete records",
    ],
    estMinutes: 90,
    resources: [],
  },

  {
    day: 24,
    title: "Build an analytics dashboard",
    brief:
      "Turn application data into a dashboard with useful metrics and visual summaries.",
    checklist: [
      "Choose three useful metrics",
      "Display summary statistics",
      "Add a visual chart",
      "Handle empty data",
    ],
    estMinutes: 90,
    resources: [],
  },

  {
    day: 25,
    title: "Build a search experience",
    brief:
      "Create a fast search interface that helps users find relevant content.",
    checklist: [
      "Create search input",
      "Filter results",
      "Show result count",
      "Create no-result state",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 26,
    title: "Build a notification preference system",
    brief:
      "Allow users to choose which notifications they want to receive.",
    checklist: [
      "Create preference controls",
      "Store preferences",
      "Display current settings",
      "Handle saved state",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 27,
    title: "Build an activity timeline",
    brief:
      "Create a timeline that clearly communicates a user's recent activity.",
    checklist: [
      "Create timeline layout",
      "Display activity events",
      "Add timestamps",
      "Handle empty activity",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 28,
    title: "Build a role-based interface",
    brief:
      "Create different interface sections based on the user's role.",
    checklist: [
      "Define user roles",
      "Create role-based navigation",
      "Hide restricted actions",
      "Test multiple roles",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 29,
    title: "Build an optimistic UI",
    brief:
      "Make an interface feel instant by updating the UI before a server response arrives.",
    checklist: [
      "Update UI immediately",
      "Send server request",
      "Handle failure",
      "Restore previous state when needed",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 30,
    title: "Build a halfway milestone",
    brief:
      "Create a milestone experience that celebrates reaching the halfway point of the challenge.",
    checklist: [
      "Show 30-day progress",
      "Display completed work",
      "Show a milestone message",
      "Make the experience shareable",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 31,
    title: "Build a reusable data hook",
    brief:
      "Create a reusable frontend hook for fetching and managing remote data.",
    checklist: [
      "Create custom hook",
      "Handle loading state",
      "Handle errors",
      "Reuse the hook",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 32,
    title: "Build a debounced search",
    brief:
      "Improve search performance by waiting briefly before sending a request.",
    checklist: [
      "Create search input",
      "Add debounce behaviour",
      "Fetch filtered results",
      "Handle loading state",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 33,
    title: "Build infinite scrolling",
    brief:
      "Load additional content as the user approaches the bottom of the page.",
    checklist: [
      "Create paginated data",
      "Detect scroll position",
      "Load additional records",
      "Show loading state",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 34,
    title: "Build a drag-and-drop board",
    brief:
      "Create a simple task board where cards can be moved between columns.",
    checklist: [
      "Create board columns",
      "Create draggable cards",
      "Handle card movement",
      "Persist the new position",
    ],
    estMinutes: 90,
    resources: [],
  },

  {
    day: 35,
    title: "Build a responsive data visualization",
    brief:
      "Create a chart that communicates a useful trend and adapts to different screens.",
    checklist: [
      "Choose meaningful data",
      "Create the chart",
      "Add labels",
      "Make it responsive",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 36,
    title: "Build an error boundary",
    brief:
      "Create a friendly fallback experience when part of your application crashes.",
    checklist: [
      "Create error boundary",
      "Display fallback UI",
      "Add recovery action",
      "Test a failure state",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 37,
    title: "Build an accessible form",
    brief:
      "Improve a form so that it can be used comfortably with keyboard and assistive technologies.",
    checklist: [
      "Add proper labels",
      "Improve focus states",
      "Connect errors to inputs",
      "Test keyboard navigation",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 38,
    title: "Build a responsive navigation drawer",
    brief:
      "Create a mobile navigation drawer that opens and closes smoothly.",
    checklist: [
      "Create drawer",
      "Add open and close states",
      "Handle outside click",
      "Test mobile behaviour",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 39,
    title: "Build a reusable notification center",
    brief:
      "Create a notification center where users can see and manage recent notifications.",
    checklist: [
      "Display notifications",
      "Add unread state",
      "Mark notifications as read",
      "Handle empty state",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 40,
    title: "Build a caching layer",
    brief:
      "Add basic caching so repeated requests can be served faster.",
    checklist: [
      "Identify cacheable data",
      "Store cached results",
      "Read from cache",
      "Handle stale data",
    ],
    estMinutes: 90,
    resources: [],
  },

  {
    day: 41,
    title: "Build a rate-limited API client",
    brief:
      "Create a client that prevents your frontend from overwhelming an API.",
    checklist: [
      "Track requests",
      "Limit request frequency",
      "Queue or delay requests",
      "Handle rejected requests",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 42,
    title: "Build a profile editing flow",
    brief:
      "Create a complete profile editing experience with validation and feedback.",
    checklist: [
      "Display current profile",
      "Allow editing",
      "Validate changes",
      "Show saved state",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 43,
    title: "Build a public developer profile",
    brief:
      "Create a public profile that communicates a developer's skills, projects and progress.",
    checklist: [
      "Add profile information",
      "Display skills",
      "Display projects",
      "Add challenge progress",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 44,
    title: "Build a project showcase",
    brief:
      "Create a project showcase that highlights what you have built and why it matters.",
    checklist: [
      "Create project cards",
      "Add project descriptions",
      "Add GitHub links",
      "Add live project links",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 45,
    title: "Build a recruiter-ready portfolio section",
    brief:
      "Design a portfolio section that quickly communicates your strongest technical work.",
    checklist: [
      "Choose strongest projects",
      "Show measurable outcomes",
      "Add technology information",
      "Keep the layout scannable",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 46,
    title: "Build a shareable progress card",
    brief:
      "Create a visual card showing a student's challenge progress that can be shared publicly.",
    checklist: [
      "Display challenge progress",
      "Display current streak",
      "Display completed days",
      "Add sharing action",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 47,
    title: "Build a leaderboard experience",
    brief:
      "Create a leaderboard that celebrates consistency without making the experience feel discouraging.",
    checklist: [
      "Display rankings",
      "Highlight current user",
      "Display useful statistics",
      "Handle ties",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 48,
    title: "Build a streak recovery experience",
    brief:
      "Design an experience that helps a user return after missing a challenge day.",
    checklist: [
      "Detect missed day",
      "Explain what happened",
      "Protect previous history",
      "Give a clear recovery action",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 49,
    title: "Build a progress milestone system",
    brief:
      "Create milestone rewards for completing important stages of a challenge.",
    checklist: [
      "Define milestones",
      "Detect milestone completion",
      "Display milestone state",
      "Celebrate completion",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 50,
    title: "Build a challenge recap",
    brief:
      "Create a recap screen that summarizes everything a student has built so far.",
    checklist: [
      "Display completed days",
      "Display streak statistics",
      "Display missed days",
      "Highlight strongest work",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 51,
    title: "Build a deployment checklist",
    brief:
      "Create a checklist that helps developers verify their project before deployment.",
    checklist: [
      "Check environment variables",
      "Check production build",
      "Check responsive layout",
      "Check deployed application",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 52,
    title: "Build a production-ready loading experience",
    brief:
      "Replace generic loading states with meaningful skeleton and progress feedback.",
    checklist: [
      "Create skeleton state",
      "Match loading layout",
      "Handle slow requests",
      "Handle loading failure",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 53,
    title: "Build an offline-friendly experience",
    brief:
      "Make an important part of your application useful even when the network is unreliable.",
    checklist: [
      "Detect offline state",
      "Show useful feedback",
      "Preserve local input",
      "Handle reconnection",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 54,
    title: "Build a performance improvement",
    brief:
      "Identify one performance bottleneck and improve the application's loading or interaction speed.",
    checklist: [
      "Measure current performance",
      "Identify a bottleneck",
      "Implement an improvement",
      "Compare before and after",
    ],
    estMinutes: 90,
    resources: [],
  },

  {
    day: 55,
    title: "Build a testing strategy",
    brief:
      "Add meaningful automated tests around an important part of your application.",
    checklist: [
      "Choose important behaviour",
      "Write tests",
      "Test an edge case",
      "Run the test suite",
    ],
    estMinutes: 75,
    resources: [],
  },

  {
    day: 56,
    title: "Build a polished empty state",
    brief:
      "Design an empty state that helps users understand what to do next.",
    checklist: [
      "Create empty-state illustration or icon",
      "Explain why the state is empty",
      "Add a clear next action",
      "Test the experience",
    ],
    estMinutes: 45,
    resources: [],
  },

  {
    day: 57,
    title: "Build a polished error experience",
    brief:
      "Replace generic error messages with a useful recovery experience.",
    checklist: [
      "Create error UI",
      "Explain what went wrong",
      "Provide recovery action",
      "Test failure scenarios",
    ],
    estMinutes: 60,
    resources: [],
  },

  {
    day: 58,
    title: "Polish your strongest project",
    brief:
      "Choose one project from the challenge and improve its UX, responsiveness and presentation.",
    checklist: [
      "Review the existing project",
      "Fix the weakest UX issue",
      "Improve responsive behaviour",
      "Deploy the polished version",
    ],
    estMinutes: 90,
    resources: [],
  },

  {
    day: 59,
    title: "Prepare your developer showcase",
    brief:
      "Create a concise showcase of your strongest work from the 60-day challenge.",
    checklist: [
      "Select your strongest projects",
      "Write project summaries",
      "Add GitHub links",
      "Add live deployment links",
    ],
    estMinutes: 90,
    resources: [],
  },

  {
    day: 60,
    title: "Ship your 60-day challenge",
    brief:
      "Complete your final challenge submission and create a public recap of everything you built.",
    checklist: [
      "Review your 60-day progress",
      "Choose your strongest project",
      "Publish your final LinkedIn post",
      "Submit your final GitHub proof",
    ],
    estMinutes: 90,
    resources: [],
  },
];


/*
 * Utility helpers
 * -------------------------
 * These will make the dashboard and day page cleaner.
 */

export function getChallengeDay(dayNumber) {
  const day = Number(dayNumber);

  return challengeDays.find((item) => item.day === day) || null;
}

export function getCurrentChallengeDay(dayNumber) {
  const day = Number(dayNumber);

  if (day < 1) return challengeDays[0];
  if (day > challengeDays.length) return challengeDays[challengeDays.length - 1];

  return challengeDays[day - 1];
}

export const TOTAL_CHALLENGE_DAYS = challengeDays.length;

