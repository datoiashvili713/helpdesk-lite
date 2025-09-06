import React, { useMemo, useState, useRef, useEffect } from "react";

export default function AssigneeAutocomplete({
  users,
  value,
  onChange,
  onFocus,
  "aria-describedby": ariaDescribedBy,
  ...props
}) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const options = useMemo(() => {
    if (!query.trim()) return users.slice(0, 10);
    const q = query.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  }, [users, query]);

  const selected = users.find((u) => String(u.id) === String(value));

  const handleSelect = (userId) => {
    onChange(userId);
    setQuery("");
    setIsOpen(false);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) => (prev < options.length - 1 ? prev + 1 : 0));
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : options.length - 1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0 && options[selectedIndex]) {
          handleSelect(options[selectedIndex].id);
        }
        break;
      case "Escape":
        setIsOpen(false);
        setSelectedIndex(-1);
        break;
    }
  };

  useEffect(() => {
    if (selectedIndex >= 0 && listRef.current) {
      const selectedElement = listRef.current.children[selectedIndex];
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: "nearest" });
      }
    }
  }, [selectedIndex]);

  return (
    <div className="relative">
      <input
        ref={inputRef}
        id="assignee"
        className="block w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
          setSelectedIndex(-1);
        }}
        onFocus={(e) => {
          setIsOpen(true);
          onFocus?.(e);
        }}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        onKeyDown={handleKeyDown}
        placeholder={selected ? selected.name : "Type to search users..."}
        aria-autocomplete="list"
        aria-controls="assignee-listbox"
        role="combobox"
        aria-expanded={isOpen}
        aria-describedby={ariaDescribedBy}
        {...props}
      />
      {isOpen && options.length > 0 && (
        <ul
          ref={listRef}
          id="assignee-listbox"
          role="listbox"
          className="absolute top-full left-0 right-0 max-h-48 overflow-auto mt-1 p-0 list-none bg-white border border-gray-300 rounded-lg shadow-lg z-50"
        >
          {options.map((user, index) => (
            <li
              key={user.id}
              role="option"
              aria-selected={index === selectedIndex}
              className={`${
                index === selectedIndex ? "bg-blue-50" : ""
              } hover:bg-gray-50`}
            >
              <button
                type="button"
                className="w-full text-left px-3 py-2 text-sm text-gray-900 hover:bg-gray-100 focus:outline-none focus:bg-blue-50"
                onClick={() => handleSelect(user.id)}
              >
                <div className="font-medium">{user.name}</div>
                <div className="text-xs text-gray-500">{user.email}</div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
