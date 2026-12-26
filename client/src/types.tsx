export type BookmarkType = {
  id: number;
  url: string;
  description: string;
  title: string;
  tags: string[];
  date_created: string;
}

export interface BookmarkData {
  id: number;
  url: string;
  description: string;
  title: string;
  tags: string[];
}

export class Bookmark implements BookmarkType {
  id: number = -2;
  url: string = "";
  description: string = '';
  title: string = '';
  tags: string[] = [];
  date_created: string = '';

  constructor(data?: BookmarkData | null) {
    if (!data) return;

    this.id = data.id;
    this.url = data.url;
    this.description = data.description;
    this.title = data.title;
    this.tags = data.tags;
    this.date_created = '';
  }
}

