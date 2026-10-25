import type { IconType } from "react-icons";
import { SiHtml5, SiTailwindcss, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiGit, SiFigma, SiMiro, SiMaze, SiNotion, SiNodedotjs, SiExpress, SiPostgresql, SiMongodb, SiDocker, SiPostman, SiPython, SiPandas, SiJupyter, SiMeta, SiGoogleads, SiGoogleanalytics, SiGoogletagmanager, SiLinux, SiGnubash, SiKubernetes, SiGithubactions, SiTerraform, SiPrometheus, SiGrafana, SiJira, SiGooglechrome } from "react-icons/si";
import { TbBrandOpenai, TbBrandAdobePhotoshop, TbBrandAdobeIllustrator, TbSql } from "react-icons/tb";
import { FaCss3Alt } from "react-icons/fa";

const logos: Record<string, [IconType, string]> = {
  HTML:[SiHtml5,"#e34f26"], CSS:[FaCss3Alt,"#1572b6"], "Tailwind CSS":[SiTailwindcss,"#0891b2"], JavaScript:[SiJavascript,"#a17b00"], TypeScript:[SiTypescript,"#3178c6"], React:[SiReact,"#087ea4"], "Next.js":[SiNextdotjs,"#111"], Git:[SiGit,"#f05032"], Figma:[SiFigma,"#a259ff"], FigJam:[SiFigma,"#a259ff"], Miro:[SiMiro,"#171c32"], Maze:[SiMaze,"#0568ff"], Notion:[SiNotion,"#111"], "Node.js":[SiNodedotjs,"#43853d"], Express:[SiExpress,"#222"], PostgreSQL:[SiPostgresql,"#4169e1"], MongoDB:[SiMongodb,"#47a248"], Docker:[SiDocker,"#2496ed"], Postman:[SiPostman,"#ff6c37"], Python:[SiPython,"#3776ab"], Pandas:[SiPandas,"#150458"], Jupyter:[SiJupyter,"#f37626"], "Meta Business Suite":[SiMeta,"#0866ff"], "Google Ads":[SiGoogleads,"#4285f4"], "Google Analytics 4":[SiGoogleanalytics,"#e37400"], "Google Tag Manager":[SiGoogletagmanager,"#246fdb"], ChatGPT:[TbBrandOpenai,"#087f65"], Linux:[SiLinux,"#222"], Bash:[SiGnubash,"#4eaa25"], Kubernetes:[SiKubernetes,"#326ce5"], "GitHub Actions":[SiGithubactions,"#2088ff"], Terraform:[SiTerraform,"#844fba"], Prometheus:[SiPrometheus,"#e6522c"], Grafana:[SiGrafana,"#f46800"], "Adobe Illustrator":[TbBrandAdobeIllustrator,"#b56700"], "Adobe Photoshop":[TbBrandAdobePhotoshop,"#087cc1"], Jira:[SiJira,"#0052cc"], "Chrome DevTools":[SiGooglechrome,"#4285f4"], SQL:[TbSql,"#39638e"],
};
const assets: Record<string, [string, string]> = { Excel:["microsoftexcel","#217346"], "Power BI":["powerbi","#b68b00"], Canva:["canva","#008e99"] };

export default function ToolLogo({ name }: { name: string }) {
  const asset = assets[name];
  if (asset) return <span className="course-tool-logo" aria-hidden="true" style={{ color:asset[1] }}><span className="course-tool-mask" style={{ maskImage:`url(/images/tools/${asset[0]}.svg)`, WebkitMaskImage:`url(/images/tools/${asset[0]}.svg)` }} /></span>;
  const [Icon, color] = logos[name] ?? [TbSql,"#1b63ed"];
  return <span className="course-tool-logo" style={{ color }} aria-hidden="true"><Icon size={29} /></span>;
}
