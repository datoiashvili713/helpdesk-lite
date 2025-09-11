import { useEffect, useState } from "react";

export function useTicketAutoSave(finalTicket, updateMutation) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("open");
  const [assigneeId, setAssigneeId] = useState("unassigned");
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [hasUserEdited, setHasUserEdited] = useState(false);
  const [originalTicket, setOriginalTicket] = useState(null);

  useEffect(() => {
    if (finalTicket) {
      setTitle(finalTicket.title || "");
      setBody(finalTicket.body || "");
      setStatus(finalTicket.status || "open");
      setAssigneeId(finalTicket.assigneeId || "unassigned");
      setHasUserEdited(false);
      setOriginalTicket(finalTicket);
    }
  }, [finalTicket]);

  useEffect(() => {
    if (!originalTicket || !hasUserEdited) return;

    const timeoutId = setTimeout(() => {
      const hasChanges =
        title !== originalTicket.title ||
        body !== originalTicket.body ||
        status !== originalTicket.status ||
        assigneeId !== originalTicket.assigneeId;

      if (hasChanges) {
        setIsAutoSaving(true);
        updateMutation.mutate({
          title,
          body,
          status,
          assigneeId,
        });
      }
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [
    title,
    body,
    status,
    assigneeId,
    originalTicket,
    hasUserEdited,
    updateMutation,
  ]);

  useEffect(() => {
    if (updateMutation.isSuccess) {
      setIsAutoSaving(false);
      setHasUserEdited(false);
    } else if (updateMutation.isError) {
      setIsAutoSaving(false);
    }

    return () => {};
  }, [updateMutation.isSuccess, updateMutation.isError]);

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    setHasUserEdited(true);
  };

  const handleBodyChange = (value) => {
    setBody(value);
    setHasUserEdited(true);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
    setHasUserEdited(true);
  };

  const handleAssigneeChange = (userId) => {
    setAssigneeId(userId);
    setHasUserEdited(true);
  };

  const overwriteFromServer = (serverTicket) => {
    if (!serverTicket) return;
    setTitle(serverTicket.title || "");
    setBody(serverTicket.body || "");
    setStatus(serverTicket.status || "open");
    setAssigneeId(serverTicket.assigneeId || "unassigned");
    setHasUserEdited(false);
    setOriginalTicket(serverTicket);
  };

  return {
    title,
    body,
    status,
    assigneeId,
    isAutoSaving,
    hasUserEdited,
    originalTicket,
    handleTitleChange,
    handleBodyChange,
    handleStatusChange,
    handleAssigneeChange,
    overwriteFromServer,
  };
}
