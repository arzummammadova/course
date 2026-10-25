export const posts = [
  { id: "1", key: "n1", image: "/media/study-group.jpg", tone: "violet", date: "2026-10-15" },
  { id: "2", key: "n2", image: "/media/study-campus.jpg", tone: "blue", date: "2026-10-02" },
  { id: "3", key: "n3", image: "/media/study-library.jpg", tone: "lime", date: "2026-09-20" },
  { id: "4", key: "n4", image: "/media/study-group.jpg", tone: "blue", date: "2026-09-15" },
  { id: "5", key: "n5", image: "/media/study-library.jpg", tone: "violet", date: "2026-09-10" },
  { id: "6", key: "n6", image: "/media/study-campus.jpg", tone: "lime", date: "2026-09-05" },
] as const;

export function getPost(id: string) {
  return posts.find((post) => post.id === id);
}
