export const courses = [
  { key: "c1", slug: "frontend", mentor: "t1", mentorPhoto: 1 },
  { key: "c2", slug: "backend", mentor: "t3", mentorPhoto: 3 },
  { key: "c3", slug: "ui-ux-design", mentor: "t2", mentorPhoto: 2 },
  { key: "c4", slug: "data-analytics", mentor: "t4", mentorPhoto: 4 },
  { key: "c5", slug: "digital-marketing", mentor: "t6", mentorPhoto: 6 },
  { key: "c6", slug: "devops", mentor: "t5", mentorPhoto: 5 },
  { key: "c7", slug: "graphic-design", mentor: "t2", mentorPhoto: 2 },
  { key: "c8", slug: "software-testing", mentor: "t3", mentorPhoto: 3 },
] as const;

export type Course = (typeof courses)[number];
export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
