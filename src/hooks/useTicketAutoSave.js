import { useEffect, useState } from "react";
import { useDebouncedValue } from "./useDebouncedValue.js";

export function useTicketAutoSave(finalTicket, updateMutation) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("open");
  const [assigneeId, setAssigneeId] = useState("unassigned");
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [hasUserEdited, setHasUserEdited] = useState(false);
  const [originalTicket, setOriginalTicket] = useState(null);

  const debouncedTitle = useDebouncedValue(title, 1000);
  const debouncedBody = useDebouncedValue(body, 1000);
  const debouncedStatus = useDebouncedValue(status, 1000);
  const debouncedAssigneeId = useDebouncedValue(assigneeId, 1000);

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

    const hasChanges =
      debouncedTitle !== originalTicket.title ||
      debouncedBody !== originalTicket.body ||
      debouncedStatus !== originalTicket.status ||
      debouncedAssigneeId !== originalTicket.assigneeId;

    if (hasChanges) {
      setIsAutoSaving(true);
      updateMutation.mutate({
        title: debouncedTitle,
        body: debouncedBody,
        status: debouncedStatus,
        assigneeId: debouncedAssigneeId,
      });
    }
  }, [
    debouncedTitle,
    debouncedBody,
    debouncedStatus,
    debouncedAssigneeId,
    originalTicket,
    hasUserEdited,
  ]);

  useEffect(() => {
    if (updateMutation.isSuccess || updateMutation.isError) {
      setIsAutoSaving(false);
      if (updateMutation.isSuccess) {
        setHasUserEdited(false);
      }
    }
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
  };
}
