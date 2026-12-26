import {
  Briefcase,
  Code,
  Database,
  Cloud,
  Brain,
  Lock,
  Wrench,
  Rocket,
  Trophy,
  GraduationCap,
  Award,
  MapPin,
  Calendar,
  Building2,
  User,
  FileCode,
  Server,
  Palette,
  Box,
  Sparkles,
  TrendingUp,
  Shield,
  Boxes,
  type LucideIcon,
} from "lucide-react";

// Navigation icons
export const navigationIcons = {
  experience: Briefcase,
  skills: Code,
  projects: Rocket,
  certifications: Trophy,
  education: GraduationCap,
} as const;

// Section header icons
export const sectionIcons = {
  experience: Briefcase,
  skills: Wrench,
  projects: Rocket,
  certifications: Trophy,
  education: GraduationCap,
} as const;

// Skill category icons
export const skillCategoryIcons = {
  backend: Server,
  frontend: Palette,
  databases: Database,
  cloudAndDevOps: Cloud,
  aiAndMl: Brain,
  apiAndAuth: Lock,
  tools: Wrench,
  integrations: Boxes,
} as const;

// Certification icons mapping
export const certificationIcons: Record<string, LucideIcon> = {
  "Machine Learning with Python": Brain,
  "AWS Certified Cloud Practitioner": Cloud,
  "Foundations of Prompt Engineering": Sparkles,
  "Python for Data Science": FileCode,
  "Power BI": TrendingUp,
};

// General purpose icons
export const generalIcons = {
  location: MapPin,
  calendar: Calendar,
  company: Building2,
  achievement: Award,
  user: User,
  security: Shield,
  feature: Box,
} as const;

// Helper to get certification icon
export function getCertificationIcon(certName: string): LucideIcon {
  return certificationIcons[certName] || Award;
}
