export interface Profile {
  name: string;
  role: string;
  description: string;
  photo: string;
  tagline?: string;
  location?: string;
  email?: string;
  phone?: string;
}

export interface SoftSkill {
  name: string;
  description: string;
}


export interface Education {
  level: string;
  institute: string;
  year: string;
  branch?: string;
  grade?: string;
  description?: string;
}

export interface Project {
  title: string;
  description: string;
  technologies?: string[];
  github?: string;
  live?: string;
  highlights?: string[];
}

export interface UserData {
  profile: Profile;
  education: Education[];
  skills: Record<string, string[]>;
  projects: Project[];
  softSkills: SoftSkill[];
  about: string;
}
