export const CATEGORIES = ['All', 'Web Apps', 'AI Solutions', 'UI/UX Clones', 'CLI Tools'] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: Category;
  tags: string[];
  links: {
    github?: string;
    live?: string;
    linkedin?: string;
  };
  details?: string;
}
