
export const UI_STYLES = {
  // Dashboard page
  page: "min-h-screen bg-slate-950 p-6 text-white md:p-10",
  logo: "text-3xl font-bold text-blue-400",
  pageHeading: "text-3xl font-bold",
  heading: "text-xl font-bold",
  mutedText: "text-slate-400",
  smallMutedText: "mt-1 text-xs text-slate-400",

  // Dashboard sections
  card: "rounded-xl bg-slate-900 p-6",
  statisticsGrid: "mt-8 grid gap-5 md:grid-cols-3",
  addTaskSection: "mt-10 rounded-xl bg-slate-900 p-6",
  taskListSection: "mt-8 rounded-xl bg-slate-900 p-6",

  // Dashboard layout
  header: "flex items-center justify-between",
  dashboardIntro: "mt-10",
  form: "mt-4 flex flex-col gap-3 sm:flex-row",
  taskList: "mt-5 space-y-3",
  taskItem:
    "flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-800 p-4",
  taskActions: "flex gap-2",

  // User information in Dashboard Header
  headerActions: "flex items-center gap-4",
  userInfo: "text-right",
  userName: "font-semibold",
  userEmail: "text-sm text-slate-400",

  // Common inputs
  input:
    "w-full rounded-lg border border-slate-700 bg-slate-800 p-3 outline-none focus:border-blue-500",

  // Buttons
  primaryButton:
    "rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 disabled:opacity-50",
  dangerButton:
    "rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700 disabled:opacity-50",
  taskButton: "rounded-lg px-3 py-2 text-sm",
  completedButton: "bg-green-700",
  incompleteButton: "bg-blue-600 hover:bg-blue-700",
  deleteButton:
    "rounded-lg bg-red-600 px-3 py-2 text-sm hover:bg-red-700",

  // Dashboard statistics
  statisticNumber: "mt-2 text-3xl font-bold",
  completedNumber: "mt-2 text-3xl font-bold text-green-400",
  pendingNumber: "mt-2 text-3xl font-bold text-yellow-400",

  // Task title
  completedTask: "text-slate-500 line-through",
  pendingTask: "text-white",

  // Messages
  errorMessage: "mt-5 rounded-lg bg-red-900/40 p-3 text-red-300",
  validationError: "mt-1 text-sm text-red-400",

  // Sign In page
  signInPage:
    "flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white",
  authCard: "w-full max-w-md rounded-2xl bg-slate-900 p-8 shadow-xl",
  authLogo: "text-center text-3xl font-bold text-blue-400",
  authTitle: "mt-6 text-center text-2xl font-semibold",
  authSubtitle: "mt-2 text-center text-slate-400",
  authForm: "mt-8 space-y-5",
  fieldLabel: "mb-2 block text-sm",
  authButton:
    "w-full rounded-lg bg-blue-600 py-3 font-semibold hover:bg-blue-700 disabled:opacity-50",
  authMessage: "text-center text-sm text-red-400",
  backLink:
    "mt-6 block text-center text-sm text-slate-400 hover:text-blue-400",

  // Sign Up page
  signUpPage:
    "flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white",
  signUpTitle: "text-center text-3xl font-bold",

  // Landing Page
  landingPage: "min-h-screen bg-slate-950 text-white",
  landingNav: "flex items-center justify-between px-10 py-6",
  landingNavLinks: "flex gap-4",
  landingButton:
    "rounded-lg bg-blue-600 px-6 py-2 hover:bg-blue-700",
  heroSection:
    "flex min-h-[70vh] flex-col items-center justify-center px-6 text-center",
  heroTitle: "max-w-3xl text-5xl font-bold",
  heroHighlight: "text-blue-400",
  heroDescription: "mt-6 max-w-xl text-lg text-gray-400",
  featuresGrid: "grid gap-6 px-10 pb-16 md:grid-cols-3",
  featureCard: "rounded-xl bg-slate-900 p-8",
  featureTitle: "text-xl font-bold",
  featureDescription: "mt-3 text-gray-400",
};

export const PRIORITY_OPTIONS = [
  { label: "High Priority", value: "High" },
  { label: "Medium Priority", value: "Medium" },
  { label: "Low Priority", value: "Low" },
] as const;
