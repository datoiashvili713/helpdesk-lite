import React, {
  useRef,
  useEffect,
  useState,
  memo,
  useMemo,
  useCallback,
} from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { formatRelativeTime } from "../../lib/utils.js";
import { TicketListSkeleton } from "./SkeletonLoader.jsx";
import { StatusPill } from "../feedback/StatusPill.jsx";

const TicketRow = memo(
  ({ ticket, isSelected, onSelect, onDoubleClick, rowIndex }) => {
    return (
      <div
        className={`will-change-transform grid grid-cols-[80px_1fr_128px_144px] gap-4 items-center py-3 px-4 border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors ${
          isSelected ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
        }`}
        onClick={() => onSelect(ticket.id)}
        onDoubleClick={() => onDoubleClick?.(ticket.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(ticket.id);
          }
        }}
        role="row"
        aria-selected={isSelected}
        aria-rowindex={rowIndex + 1}
        tabIndex={0}
      >
        <div className="text-sm font-mono text-gray-500">
          #{String(ticket.id).slice(0, 5)}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-medium text-gray-900 truncate">
            {ticket.title}
          </div>
          <div className="text-sm text-gray-500 truncate">{ticket.body}</div>
        </div>
        <div className="flex justify-start">
          <StatusPill value={ticket.status || "open"} size="sm" />
        </div>
        <div className="text-sm text-gray-500 text-right">
          {formatRelativeTime(ticket.updatedAt)}
        </div>
      </div>
    );
  }
);

TicketRow.displayName = "TicketRow";

export default function TicketsTable({
  tickets,
  isLoading,
  selectedTicketId,
  onTicketSelect,
  onTicketDoubleClick,
  onSort,
  sortField,
  sortDirection,
}) {
  const tableRef = useRef(null);

  const rowVirtualizer = useVirtualizer({
    count: tickets.length,
    getScrollElement: () => tableRef.current,
    estimateSize: () => 64,
    overscan: 10,
    measureElement: undefined,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedIndexRef = useRef(0);
  selectedIndexRef.current = selectedIndex;

  const indexById = useMemo(() => {
    const m = new Map();
    for (let i = 0; i < tickets.length; i++) {
      m.set(tickets[i].id, i);
    }
    return m;
  }, [tickets]);

  useEffect(() => {
    if (selectedTicketId == null) return;
    const idx = indexById.get(selectedTicketId);
    if (idx != null && idx !== selectedIndexRef.current) {
      setSelectedIndex(idx);
    }
  }, [selectedTicketId, indexById]);

  const pendingDeltaRef = useRef(0);
  const rafRef = useRef(0);

  const flushNav = useCallback(() => {
    rafRef.current = 0;

    const length = tickets.length;
    if (!length) return;

    let next = selectedIndexRef.current + pendingDeltaRef.current;
    pendingDeltaRef.current = 0;

    if (next < 0) next = 0;
    if (next > length - 1) next = length - 1;
    if (next === selectedIndexRef.current) return;

    setSelectedIndex(next);

    const nextTicket = tickets[next];
    if (nextTicket) onTicketSelect?.(nextTicket.id);

    requestAnimationFrame(() => {
      rowVirtualizer.scrollToIndex(next, { align: "center" });
    });
  }, [onTicketSelect, rowVirtualizer, tickets]);

  const scheduleFlush = useCallback(() => {
    if (!rafRef.current) rafRef.current = requestAnimationFrame(flushNav);
  }, [flushNav]);

  const onKeyDown = useCallback(
    (e) => {
      if (document.activeElement !== tableRef.current) return;

      switch (e.key) {
        case "Enter": {
          e.preventDefault();
          const id = tickets[selectedIndexRef.current]?.id;
          if (id) onTicketDoubleClick?.(id);
          return;
        }
        case "ArrowDown":
          e.preventDefault();
          pendingDeltaRef.current += 1;
          scheduleFlush();
          return;
        case "ArrowUp":
          e.preventDefault();
          pendingDeltaRef.current -= 1;
          scheduleFlush();
          return;
        case "PageDown":
          e.preventDefault();
          pendingDeltaRef.current += 20;
          scheduleFlush();
          return;
        case "PageUp":
          e.preventDefault();
          pendingDeltaRef.current -= 20;
          scheduleFlush();
          return;
        default:
          return;
      }
    },
    [onTicketDoubleClick, scheduleFlush, tickets]
  );

  useEffect(() => {
    const el = tableRef.current;
    if (!el) return;
    el.addEventListener("keydown", onKeyDown);
    return () => {
      el.removeEventListener("keydown", onKeyDown);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [onKeyDown]);

  if (isLoading) {
    return <TicketListSkeleton count={20} />;
  }

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="text-gray-400">↕</span>;
    return sortDirection === "asc" ? <span>↑</span> : <span>↓</span>;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
        <div className="grid grid-cols-[80px_1fr_128px_144px] gap-4 items-center p-4">
          <button
            className="text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 rounded px-2 py-1 -mx-2 -my-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => onSort("id")}
            onKeyDown={(e) => e.key === "Enter" && onSort("id")}
            aria-label={`Sort by ID ${
              sortField === "id"
                ? sortDirection === "asc"
                  ? "ascending"
                  : "descending"
                : ""
            }`}
          >
            <div className="flex items-center gap-1">
              ID <SortIcon field="id" />
            </div>
          </button>
          <button
            className="text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 rounded px-2 py-1 -mx-2 -my-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => onSort("title")}
            onKeyDown={(e) => e.key === "Enter" && onSort("title")}
            aria-label={`Sort by Title ${
              sortField === "title"
                ? sortDirection === "asc"
                  ? "ascending"
                  : "descending"
                : ""
            }`}
          >
            <div className="flex items-center gap-1">
              Title <SortIcon field="title" />
            </div>
          </button>
          <button
            className="text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 rounded px-2 py-1 -mx-2 -my-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => onSort("status")}
            onKeyDown={(e) => e.key === "Enter" && onSort("status")}
            aria-label={`Sort by Status ${
              sortField === "status"
                ? sortDirection === "asc"
                  ? "ascending"
                  : "descending"
                : ""
            }`}
          >
            <div className="flex items-center gap-1">
              Status <SortIcon field="status" />
            </div>
          </button>
          <button
            className="text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 rounded px-2 py-1 -mx-2 -my-1 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => onSort("updatedAt")}
            onKeyDown={(e) => e.key === "Enter" && onSort("updatedAt")}
            aria-label={`Sort by Updated ${
              sortField === "updatedAt"
                ? sortDirection === "asc"
                  ? "ascending"
                  : "descending"
                : ""
            }`}
          >
            <div className="flex items-center gap-1 justify-end">
              Updated <SortIcon field="updatedAt" />
            </div>
          </button>
        </div>
      </div>

      <div
        ref={tableRef}
        className="h-96 overflow-auto focus:outline-none focus:ring-2 focus:ring-blue-500"
        tabIndex={0}
        role="grid"
        aria-label="Tickets table"
        aria-rowcount={tickets.length}
        aria-colcount={4}
        onClick={() => tableRef.current?.focus()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            tableRef.current?.focus();
          }
        }}
      >
        <div
          className="relative will-change-transform"
          style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const ticket = tickets[virtualRow.index];
            const isSelected = virtualRow.index === selectedIndex;

            return (
              <div
                key={virtualRow.key}
                className="absolute top-0 left-0 w-full will-change-transform"
                style={{
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <TicketRow
                  ticket={ticket}
                  isSelected={isSelected}
                  onSelect={onTicketSelect}
                  onDoubleClick={onTicketDoubleClick}
                  rowIndex={virtualRow.index}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
