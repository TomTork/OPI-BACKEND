export interface IRent {
  rent?: string;
  start: Date | string;
  end: Date | string;
  mark: string;
  books: string[];
  client: string;
}
