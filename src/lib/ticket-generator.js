import { TICKET_TEMPLATES, ASSIGNEE_OPTIONS } from "./constants.js";

const NOTE_TEMPLATES = [
  "Initial investigation started",
  "Waiting for more information from user",
  "Escalated to senior support",
  "Working on resolution",
  "Testing fix in staging environment",
  "Fix deployed to production",
  "Issue resolved, monitoring for 24h",
  "Follow-up scheduled with user",
  "Additional context provided by user",
  "Root cause identified",
  "Temporary workaround provided",
  "Permanent fix in progress",
  "Issue confirmed resolved",
  "User training provided",
  "Documentation updated",
];

const NAMES = [
  "John Smith",
  "Sarah Johnson",
  "Mike Chen",
  "Emily Davis",
  "Alex Rodriguez",
  "Lisa Wang",
  "David Brown",
  "Maria Garcia",
  "Tom Wilson",
  "Anna Taylor",
];

function generateNotes(ticketId, count = 5) {
  const notes = [];
  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 7) + 1;
    const noteDate = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
    notes.push({
      id: `${ticketId}-note-${i}`,
      postId: ticketId,
      name: NAMES[Math.floor(Math.random() * NAMES.length)],
      email: `user${Math.floor(Math.random() * 1000)}@example.com`,
      body: NOTE_TEMPLATES[Math.floor(Math.random() * NOTE_TEMPLATES.length)],
      createdAt: noteDate.toISOString(),
    });
  }
  return notes;
}

export function generateTickets(apiTickets, targetCount) {
  const generatedTickets = [...apiTickets];

  generatedTickets.forEach((ticket) => {
    if (!ticket.updatedAtMs) {
      ticket.updatedAtMs = new Date(ticket.updatedAt).getTime();
    }
  });

  while (generatedTickets.length < targetCount) {
    const template =
      TICKET_TEMPLATES[Math.floor(Math.random() * TICKET_TEMPLATES.length)];
    const assignee =
      ASSIGNEE_OPTIONS[Math.floor(Math.random() * ASSIGNEE_OPTIONS.length)];
    const statuses = ["open", "ack", "resolved"];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    const now = Date.now();
    const daysAgo = Math.floor(Math.random() * 120) + 1;
    const hoursLater = Math.floor(Math.random() * 120) + 1;

    const createdAt = new Date(now - daysAgo * 24 * 60 * 60 * 1000);
    const updatedAtCandidate = new Date(
      createdAt.getTime() + hoursLater * 60 * 60 * 1000
    );

    const oneDayAgo = now - 24 * 60 * 60 * 1000;
    const updatedAt = new Date(
      Math.min(updatedAtCandidate.getTime(), oneDayAgo)
    );
    const updatedAtMs = updatedAt.getTime();

    const ticket = {
      id: 100 + generatedTickets.length,
      userId: Math.floor(Math.random() * 10) + 1,
      title: template.title,
      body: template.body,
      status,
      assigneeId: assignee.value,
      createdAt: createdAt.toISOString(),
      updatedAt: updatedAt.toISOString(),
      updatedAtMs,
    };

    generatedTickets.push(ticket);
  }

  return generatedTickets;
}

export async function generateTicketsChunked(
  apiTickets,
  targetCount,
  onProgress
) {
  const generatedTickets = [...apiTickets];
  const chunkSize = 1000;

  generatedTickets.forEach((ticket) => {
    if (!ticket.updatedAtMs) {
      ticket.updatedAtMs = new Date(ticket.updatedAt).getTime();
    }
  });

  while (generatedTickets.length < targetCount) {
    const remaining = targetCount - generatedTickets.length;
    const currentChunkSize = Math.min(chunkSize, remaining);

    for (let i = 0; i < currentChunkSize; i++) {
      const template =
        TICKET_TEMPLATES[Math.floor(Math.random() * TICKET_TEMPLATES.length)];
      const assignee =
        ASSIGNEE_OPTIONS[Math.floor(Math.random() * ASSIGNEE_OPTIONS.length)];
      const statuses = ["open", "ack", "resolved"];
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      const now = Date.now();
      const daysAgo = Math.floor(Math.random() * 120) + 1;
      const hoursLater = Math.floor(Math.random() * 120) + 1;

      const createdAt = new Date(now - daysAgo * 24 * 60 * 60 * 1000);
      const updatedAtCandidate = new Date(
        createdAt.getTime() + hoursLater * 60 * 60 * 1000
      );
      const oneDayAgo = now - 24 * 60 * 60 * 1000;
      const updatedAt = new Date(
        Math.min(updatedAtCandidate.getTime(), oneDayAgo)
      );
      const updatedAtMs = updatedAt.getTime();

      const ticket = {
        id: 100 + generatedTickets.length,
        userId: Math.floor(Math.random() * 10) + 1,
        title: template.title,
        body: template.body,
        status,
        assigneeId: assignee.value,
        createdAt: createdAt.toISOString(),
        updatedAt: updatedAt.toISOString(),
        updatedAtMs,
      };

      generatedTickets.push(ticket);
    }

    if (onProgress) {
      onProgress(generatedTickets.length, targetCount);
    }

    await new Promise((resolve) => setTimeout(resolve, 0));
  }

  return generatedTickets;
}

export function generateNotesForTicket(ticketId) {
  return generateNotes(ticketId);
}
