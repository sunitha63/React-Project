import type { Education } from "../../../data/user.type";
import "./education.component.scss";
import Template from "./education.component.html";

interface EducationProps {
  education: Education[];
}

const EducationComponent = ({ education }: EducationProps) => {
  return Template(education);
};

export default EducationComponent;
