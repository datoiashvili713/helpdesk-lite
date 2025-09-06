import { api } from "./client.js";

export async function fetchTickets() {
  const posts = await api.get("/posts");

  return posts.map((p) => {
    const daysAgo = Math.floor(Math.random() * 180) + 1;
    const hoursLater = Math.floor(Math.random() * 168) + 1;
    const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
    const updatedAtCandidate = new Date(
      createdAt.getTime() + hoursLater * 60 * 60 * 1000
    );
    const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
    const updatedAt = new Date(
      Math.min(updatedAtCandidate.getTime(), oneDayAgo)
    );
    const updatedAtMs = updatedAt.getTime();

    return {
      ...p,
      status: ["open", "ack", "resolved"][Math.floor(Math.random() * 3)],
      assigneeId: Math.floor(Math.random() * 10) + 1,
      createdAt: createdAt.toISOString(),
      updatedAt: updatedAt.toISOString(),
      updatedAtMs: updatedAtMs,
    };
  });
}

export function fetchTicket(id) {
  return api.get(`/posts/${id}`);
}

export function createTicket(data) {
  return api.post("/posts", data);
}

export function updateTicket(id, data) {
  return api.patch(`/posts/${id}`, data);
}

export function deleteTicket(id) {
  return api.del(`/posts/${id}`);
}

export function fetchUsers() {
  return api.get("/users");
}

export function fetchComments(postId) {
  return api.get(`/posts/${postId}/comments`);
}

export function fetchNotes(postId) {
  return fetchComments(postId);
}

export function createComment(data) {
  return api.post("/comments", data);
}

export function createNote(data) {
  return createComment(data);
}
