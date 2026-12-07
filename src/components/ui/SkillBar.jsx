import {
  FaReact,
  FaJsSquare,
  FaHtml5,
  FaNodeJs,
  FaJava,
  FaDatabase,
  FaPython,
  FaGitAlt,
  FaCode,
  FaNetworkWired,
  FaBrain,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiMongodb,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiCplusplus,
  SiCisco,
} from 'react-icons/si';

// JSON'daki icon anahtarını ilgili React ikon bileşenine eşler
const iconMap = {
  react: FaReact,
  javascript: FaJsSquare,
  html: FaHtml5,
  tailwind: SiTailwindcss,
  node: FaNodeJs,
  java: FaJava,
  sql: FaDatabase,
  mongodb: SiMongodb,
  python: FaPython,
  pytorch: SiPytorch,
  scikitlearn: SiScikitlearn,
  pandas: SiPandas,
  git: FaGitAlt,
  vscode: FaCode,
  cpp: SiCplusplus,
  cisco: SiCisco,
  network: FaNetworkWired,
};

// Tek bir yeteneğin ikon, isim ve yüzde çubuğunu gösterir
export default function SkillBar({ name, level, icon }) {
  const IconComponent = iconMap[icon] || FaBrain;

  return (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">
          <IconComponent className="skill-icon" size={18} />
          {name}
        </span>
        <span className="skill-level">%{level}</span>
      </div>
      <div className="skill-track" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100}>
        <div className="skill-fill" style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}
