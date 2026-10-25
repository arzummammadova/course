import type { ReactNode } from "react";

type Props = { slug: string };

const icons: Record<string, ReactNode> = {
  "graphic-design": <><path d="m200 75-85 120 85 65 85-65-85-120ZM200 75v96" /><circle cx="200" cy="187" r="16" /><path d="M115 195h170M153 260h94" /></>,
  "software-testing": <><rect x="100" y="78" width="200" height="188" rx="20" /><path d="m132 133 12 12 22-26M185 133h80m-133 55 12 12 22-26M185 188h80M132 235h133" /></>,
  frontend: <><rect x="84" y="93" width="232" height="150" rx="18" /><path d="m143 151-28 22 28 22M258 151l28 22-28 22M218 132l-34 82" /></>,
  backend: <><ellipse cx="200" cy="117" rx="98" ry="34" /><path d="M102 117v92c0 19 44 34 98 34s98-15 98-34v-92M102 163c0 19 44 34 98 34s98-15 98-34" /><circle cx="261" cy="116" r="6" /><circle cx="261" cy="162" r="6" /></>,
  "ui-ux-design": <><rect x="78" y="76" width="244" height="188" rx="22" /><rect x="101" y="102" width="82" height="16" rx="8" /><rect x="101" y="137" width="198" height="75" rx="14" /><circle cx="124" cy="239" r="9" /><path d="M150 239h74M248 239h50" /></>,
  "data-analytics": <><path d="M91 246V91M91 246h225" /><rect x="121" y="181" width="39" height="65" rx="7" /><rect x="183" y="139" width="39" height="107" rx="7" /><rect x="245" y="96" width="39" height="150" rx="7" /><path d="m116 141 63-35 52 14 66-59" /></>,
  "digital-marketing": <><path d="M112 157h52l100-55v135l-100-55h-52a13 13 0 0 1-13-13v1a13 13 0 0 1 13-13Z" /><path d="m148 183 17 65h-42l-14-65M286 139c14 12 14 48 0 61" /></>,
  devops: <><path d="M200 169c-31-51-63-74-90-61-32 16-24 77 15 91 28 11 55-10 75-30Zm0 0c31-51 63-74 90-61 32 16 24 77-15 91-28 11-55-10-75-30Z" /><circle cx="200" cy="169" r="13" /></>,
};

export default function CourseVisual({ slug }: Props) {
  return (
    <div className="course-visual" aria-hidden="true">
      <svg className="course-visual-orbits" viewBox="0 0 420 330" fill="none"><ellipse cx="210" cy="165" rx="184" ry="118" /><ellipse cx="210" cy="165" rx="157" ry="137" transform="rotate(24 210 165)" /><ellipse cx="210" cy="165" rx="136" ry="166" transform="rotate(62 210 165)" /></svg>
      <svg className="course-visual-icon" viewBox="0 0 400 330" fill="none">{icons[slug] ?? icons.frontend}</svg>
      <span className="course-dot course-dot-one" /><span className="course-dot course-dot-two" /><span className="course-dot course-dot-three" />
    </div>
  );
}
