import type { Project } from "../../../data/user.type";
import Template from "./project.component.html";
import "./project.component.scss";

interface ProjectsProps {
  projects: Project[];
}

const ProjectsComponent = ({ projects }: ProjectsProps) => {
  return Template(projects);
};

export default ProjectsComponent;
