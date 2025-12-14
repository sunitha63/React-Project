import type { Profile } from "../../../data/user.type";
import "./hero.component.scss";
import Template from "./hero.component.html";

interface HeroProps {
  profile: Profile;
}

const HeroComponent = ({ profile }: HeroProps) => {
  return Template(profile);
};

export default HeroComponent;
