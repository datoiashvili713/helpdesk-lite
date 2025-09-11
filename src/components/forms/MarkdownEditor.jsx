import React, { useState } from "react";

const escapeHtml = (unsafe) =>
  unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const MarkdownPreview = ({ content }) => {
  const formatMarkdown = (text) => {
    if (!text) return "";

    const safe = escapeHtml(text);
    return safe
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(
        /`(.*?)`/g,
        "<code class='bg-gray-100 px-1 py-0.5 rounded text-sm'>$1</code>"
      )
      .replace(
        /^### (.*$)/gim,
        "<h3 class='text-lg font-semibold mt-4 mb-2'>$1</h3>"
      )
      .replace(
        /^## (.*$)/gim,
        "<h2 class='text-xl font-semibold mt-4 mb-2'>$1</h2>"
      )
      .replace(
        /^# (.*$)/gim,
        "<h1 class='text-2xl font-bold mt-4 mb-2'>$1</h1>"
      )
      .replace(/^\* (.*$)/gim, "<li class='ml-4'>$1</li>")
      .replace(/^- (.*$)/gim, "<li class='ml-4'>$1</li>")
      .replace(/^\d+\. (.*$)/gim, "<li class='ml-4'>$1</li>")
      .replace(/\n\n/g, "</p><p class='mb-2'>")
      .replace(/\n/g, "<br>");
  };

  return (
    <div
      className="prose prose-sm max-w-none"
      dangerouslySetInnerHTML={{
        __html: `<p class='mb-2'>${formatMarkdown(content)}</p>`,
      }}
    />
  );
};

export default function MarkdownEditor({
  value,
  onChange,
  placeholder,
  ...props
}) {
  const [viewMode, setViewMode] = useState("edit");

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-gray-700">Description</div>
        <div className="flex rounded-lg border border-gray-300 overflow-hidden">
          <button
            type="button"
            onClick={() => setViewMode("edit")}
            className={`px-3 py-1 text-xs font-medium ${
              viewMode === "edit"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => setViewMode("preview")}
            className={`px-3 py-1 text-xs font-medium ${
              viewMode === "preview"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Preview
          </button>
          <button
            type="button"
            onClick={() => setViewMode("split")}
            className={`px-3 py-1 text-xs font-medium ${
              viewMode === "split"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Split
          </button>
        </div>
      </div>

      <div
        className={`${viewMode === "split" ? "grid grid-cols-2 gap-4" : ""}`}
      >
        {(viewMode === "edit" || viewMode === "split") && (
          <div>
            {viewMode === "split" && (
              <div className="text-xs text-gray-500 mb-1">Editor</div>
            )}
            <textarea
              className="block w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              rows={8}
              aria-label="Ticket description editor"
              aria-describedby="markdown-help"
              {...props}
            />
          </div>
        )}

        {(viewMode === "preview" || viewMode === "split") && (
          <div>
            {viewMode === "split" && (
              <div className="text-xs text-gray-500 mb-1">Preview</div>
            )}
            <div className="block w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 min-h-[200px] overflow-auto">
              {value ? (
                <MarkdownPreview content={value} />
              ) : (
                <div className="text-gray-400 italic">
                  No content to preview
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div id="markdown-help" className="text-xs text-gray-500">
        Supports <strong>**bold**</strong>, <em>*italic*</em>,{" "}
        <code>`code`</code>, headers (# ## ###), and lists (- * 1.)
      </div>
    </div>
  );
}
