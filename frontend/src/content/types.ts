import type {
  ArchitectureTopic,
  Certification,
  Education,
  Experience,
  Post,
  Profile,
  Project,
  SkillCategory,
} from "@/types/api";

/** Todo el contenido del sitio en un idioma: la forma de cada fallback local. */
export interface PortfolioContent {
  profile: Profile;
  projects: Project[];
  skills: SkillCategory[];
  experience: Experience[];
  architecture: ArchitectureTopic[];
  certifications: Certification[];
  education: Education[];
  posts: Post[];
}
