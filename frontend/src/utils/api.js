const API_BASE = import.meta.env.VITE_API_BASE_URL;

const JSON_HEADERS = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

export const fetchDiscussions = async () => {
  const res = await fetch(`${API_BASE}/forum/discussions`);
  if (!res.ok) {
    throw new Error("Failed to fetch discussions");
  }
  return await res.json();
};

export const createDiscussion = async (data, token) => {
  const res = await fetch(`${API_BASE}/forum/discussions`, {
    method: "POST",
    headers: {
      ...JSON_HEADERS,
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to create discussion");
  return await res.json();
};

export const fetchDiscussionsByTag = async (tag) => {
  const res = await fetch(
    `${API_BASE}/forum/discussions?tag=${encodeURIComponent(tag)}`
  );
  if (!res.ok) throw new Error("Failed to fetch tag discussions");
  return await res.json();
};

export async function fetchDiscussionById(id) {
  const res = await fetch(`${API_BASE}/forum/discussions`);
  const allDiscussions = await res.json();
  return allDiscussions.find((d) => d.id === parseInt(id));
}

export const updateDiscussion = async (id, data, token) => {
  const res = await fetch(`${API_BASE}/forum/discussions/${id}`, {
    method: "PUT",
    headers: {
      ...JSON_HEADERS,
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to update discussion");
  return res.json();
};

export async function deleteDiscussion(id) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}/forum/discussions/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to delete discussion");
  return true;
}

export async function updateComment(commentId, newContent) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}/forum/comments/${commentId}`, {
    method: "PUT",
    headers: {
      ...JSON_HEADERS,
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ content: newContent }),
  });

  if (!res.ok) throw new Error("Failed to update comment");
  return await res.json();
}
