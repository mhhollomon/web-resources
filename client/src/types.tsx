export type BookmarkType = {
  id: number;
  url: string;
  description: string;
  clean_desc? : string;
  title: string;
  tags: string[];
  date_created: string;
}

export interface BookmarkData extends BookmarkType {};

