export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatRelativeTime = (date) => {
  const now = new Date();
  const diff = now - new Date(date);
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(date);
};

export const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const throttle = (func, limit) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

export const simulateNetworkFailure = (probability = 0.2, delay = 500) => {
  return new Promise((resolve, reject) => {
    if (Math.random() < probability) {
      setTimeout(() => reject(new Error("Simulated network failure")), delay);
    } else {
      resolve();
    }
  });
};

export const createOptimisticTicket = (data, id = Date.now()) => {
  const now = Date.now();
  return {
    id,
    ...data,
    status: data.status || "open",
    assigneeId: data.assigneeId || "unassigned",
    createdAt: new Date(now).toISOString(),
    updatedAt: new Date(now).toISOString(),
    updatedAtMs: now,
  };
};

export const updateTicketTimestamps = (ticket) => {
  const now = Date.now();
  return {
    ...ticket,
    updatedAt: new Date(now).toISOString(),
    updatedAtMs: now,
  };
};

export const getStatusColor = (status) => {
  const colors = {
    open: "blue",
    ack: "yellow",
    resolved: "green",
  };
  return colors[status] || "blue";
};

export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

export const sortTickets = (tickets, sortField, sortDir) => {
  return [...tickets].sort((a, b) => {
    let aValue, bValue;

    switch (sortField) {
      case "id":
        aValue = a.id;
        bValue = b.id;
        break;
      case "title":
        aValue = (a.title || "").toLowerCase();
        bValue = (b.title || "").toLowerCase();
        break;
      case "status":
        aValue = a.status || "open";
        bValue = b.status || "open";
        break;
      case "updatedAt":
      default:
        aValue = (a.updatedAtMs ?? new Date(a.updatedAt ?? 0).getTime()) || 0;
        bValue = (b.updatedAtMs ?? new Date(b.updatedAt ?? 0).getTime()) || 0;
        break;
    }

    if (sortDir === "asc") {
      return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
    } else {
      return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
    }
  });
};

export const filterTickets = (tickets, filters) => {
  const { q, status, assigneeId } = filters;

  return tickets.filter((ticket) => {
    const searchMatch =
      !q ||
      ticket.title.toLowerCase().includes(q.toLowerCase()) ||
      ticket.body.toLowerCase().includes(q.toLowerCase());

    const statusMatch = status === "all" || ticket.status === status;
    const assigneeMatch =
      assigneeId === "all" || String(ticket.assigneeId) === String(assigneeId);

    return searchMatch && statusMatch && assigneeMatch;
  });
};
