export type Language = 'tr' | 'en' | 'ja';

export type RouteId =
  | 'home'
  | 'projects'
  | 'about'
  | 'latest'
  | 'contact'
  | 'basvuru'
  | 'zirve'
  | 'japonya'
  | 'ethnoherba';

export type CursorMode =
  | 'default'
  | 'link'
  | 'card'
  | 'botanical'
  | 'zirve'
  | 'game'
  | 'external'
  | 'micro';

export interface NavItem {
  id: RouteId;
  label: string;
  isFeatured?: boolean;
}

export interface JapanStop {
  id: string;
  city: string;
  jpLabel: string;
  dates: string;
  nights: string;
  summary: string;
}

export interface PlanActivityItem {
  id: string;
  title: string;
  description: string;
  note?: string;
}

export interface PlanGroup {
  id: string;
  category: string;
  index: string;
  summary: string;
  image: string;
  imageAlt: string;
  location: string;
  items: PlanActivityItem[];
}

export interface PastWorkItem {
  id: string;
  index: string;
  title: string;
  category: string;
  dateLabel?: string;
  location: string;
  summary: string;
  details: string[];
  image: string;
  imageAlt: string;
  externalUrl?: string;
  externalLabel?: string;
  highlight?: boolean;
}

export interface FlagshipProject {
  id: 'zirve' | 'japonya' | 'ethnoherba';
  index: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  status: string;
  location: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  cursorMode: CursorMode;
  cursorLabel: string;
  externalGameUrl?: string;
  externalGameLabel?: string;
  externalGameNote?: string;
}
