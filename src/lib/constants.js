export const TICKET_STATUSES = {
  OPEN: "open",
  ACKNOWLEDGED: "ack",
  RESOLVED: "resolved",
};

export const TICKET_STATUS_LABELS = {
  [TICKET_STATUSES.OPEN]: "Open",
  [TICKET_STATUSES.ACKNOWLEDGED]: "Acknowledged",
  [TICKET_STATUSES.RESOLVED]: "Resolved",
};

export const TICKET_STATUS_COLORS = {
  [TICKET_STATUSES.OPEN]: "blue",
  [TICKET_STATUSES.ACKNOWLEDGED]: "yellow",
  [TICKET_STATUSES.RESOLVED]: "green",
};

export const SORT_DIRECTIONS = {
  ASC: "asc",
  DESC: "desc",
};

export const DEFAULT_TICKET_COUNT = 100;
export const MASSIVE_TICKET_COUNT = 50000;

export const TICKET_TEMPLATES = [
  { title: "Login issues", body: "Users unable to log in to the system" },
  { title: "Payment processing error", body: "Credit card payments failing" },
  {
    title: "Email notifications not working",
    body: "Users not receiving email alerts",
  },
  { title: "Slow page loading", body: "Website performance issues" },
  { title: "Database connection error", body: "Unable to connect to database" },
  { title: "File upload problem", body: "Users cannot upload files" },
  {
    title: "Search functionality broken",
    body: "Search results not displaying",
  },
  { title: "Mobile app crash", body: "App crashes on iOS devices" },
  { title: "API rate limiting", body: "API requests being rate limited" },
  { title: "User profile update", body: "Profile information not saving" },
  { title: "Password reset issue", body: "Password reset emails not sent" },
  { title: "Checkout process error", body: "Shopping cart checkout failing" },
  { title: "Image upload failure", body: "Profile pictures not uploading" },
  {
    title: "Notification settings",
    body: "Users cannot change notification preferences",
  },
  { title: "Data export problem", body: "Export functionality not working" },
  { title: "Session timeout", body: "Users being logged out too quickly" },
  { title: "Browser compatibility", body: "Issues with older browsers" },
  { title: "SSL certificate error", body: "Security certificate warnings" },
  { title: "Backup system failure", body: "Automated backups not running" },
  { title: "Performance monitoring", body: "System monitoring alerts" },
];

export const ASSIGNEE_OPTIONS = [
  { value: "unassigned", label: "Unassigned" },
  { value: "1", label: "User 1" },
  { value: "2", label: "User 2" },
  { value: "3", label: "User 3" },
  { value: "4", label: "User 4" },
  { value: "5", label: "User 5" },
  { value: "6", label: "User 6" },
  { value: "7", label: "User 7" },
  { value: "8", label: "User 8" },
  { value: "9", label: "User 9" },
  { value: "10", label: "User 10" },
];
