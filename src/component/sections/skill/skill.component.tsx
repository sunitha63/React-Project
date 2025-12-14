
import Template from "./skill.component.html";
import "./skill.component.scss";

interface SkillsProps {
  skills: { [key: string]: string[] };
}

const SkillsComponent = ({ skills }: SkillsProps) => {
  return Template(skills);
};

export default SkillsComponent;