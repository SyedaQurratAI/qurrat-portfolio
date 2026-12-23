export const CATEGORIES = ['All', 'Client Work', 'AI Solutions', 'Web Apps'] as const;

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
