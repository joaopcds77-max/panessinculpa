export interface Ebook {
  id: string;
  title: string;
  subtitle: string;
  driveEmbedUrl: string;
  driveViewUrl: string;
  downloadUrl: string;
  pagesCount: number;
  badge: string;
  description: string;
}

export interface VideoLesson {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  duration: string;
  moduleCategoryId: string;
  moduleTitle: string;
  order: number;
  tags: string[];
}

export interface VideoModule {
  id: string;
  title: string;
  description: string;
  iconName: string;
  videoCount: number;
}

export interface PersonalNote {
  videoId: string;
  text: string;
  updatedAt: string;
}

export type ThemeMode = 'light' | 'dark';
