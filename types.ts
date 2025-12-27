
export interface ProjectCardProps {
  title: string;
  description: string;
  image?: string;
}

export interface NewsPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
}

export enum Language {
  EN = 'en',
  AR = 'ar'
}
