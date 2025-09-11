import React from "react";
import AssigneeAutocomplete from "./AssigneeAutocomplete.jsx";
import MarkdownEditor from "./MarkdownEditor.jsx";

export default function TicketForm({
  title,
  body,
  status,
  assigneeId,
  users,
  onTitleChange,
  onBodyChange,
  onStatusChange,
  onAssigneeChange,
}) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-2">
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="title"
          >
            Title
          </label>
          <input
            id="title"
            className="block w-full px-4 py-3 text-sm border border-slate-200 rounded-xl bg-white/50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 shadow-sm hover:shadow-md"
            value={title}
            onChange={onTitleChange}
            placeholder="Enter ticket title..."
            aria-describedby="title-help"
          />
          <div id="title-help" className="text-xs text-slate-500 mt-1">
            Enter a descriptive title for the ticket
          </div>
        </div>
        <div className="space-y-2">
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="status"
          >
            Status
          </label>
          <select
            id="status"
            className="block w-full px-4 py-3 text-sm border border-slate-200 rounded-xl bg-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 shadow-sm hover:shadow-md pr-8"
            value={status}
            onChange={onStatusChange}
            onFocus={(e) => e.stopPropagation()}
            aria-describedby="status-help"
          >
            <option value="open">Open</option>
            <option value="ack">Acknowledged</option>
            <option value="resolved">Resolved</option>
          </select>
          <div id="status-help" className="text-xs text-slate-500 mt-1">
            Select the current status of the ticket
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-6">
        <label
          className="block text-sm font-medium text-slate-700"
          htmlFor="assignee"
        >
          Assignee
        </label>
        <AssigneeAutocomplete
          id="assignee"
          aria-describedby="assignee-help"
          users={users}
          value={assigneeId}
          onChange={onAssigneeChange}
          onFocus={(e) => e.stopPropagation()}
        />
        <div id="assignee-help" className="text-xs text-slate-500 mt-1">
          Type to search and select an assignee
        </div>
      </div>

      <MarkdownEditor
        value={body}
        onChange={onBodyChange}
        placeholder="Enter ticket description... (Markdown supported)"
      />
    </>
  );
}
