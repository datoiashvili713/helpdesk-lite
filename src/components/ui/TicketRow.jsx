import React, { memo } from "react";
import { StatusPill } from "../feedback/StatusPill.jsx";
import { useUI } from "../../store/ui.js";

export default memo(function TicketRow({ ticket, isActive, onActivate }) {
  const { meta } = useUI();
  const m = meta[ticket.id] || {
    status: ticket.status || "open",
    assigneeId: ticket.assigneeId || "unassigned",
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onActivate(ticket.id);
    }
  };

  return (
    <div
      className="ticket-row"
      role="option"
      aria-selected={isActive}
      tabIndex={0}
      onClick={() => onActivate(ticket.id)}
      onKeyDown={handleKeyDown}
    >
      <div className="ticket-id">#{ticket.id}</div>
      <div className="ticket-content">
        <div className="ticket-title">{ticket.title}</div>
        <div className="ticket-body">{ticket.body}</div>
      </div>
      <div>
        <StatusPill value={m.status || "open"} />
      </div>
      <div style={{ fontSize: 11 }} className="muted">
        {new Date(ticket.updatedAt).toLocaleString()}
      </div>
    </div>
  );
});
