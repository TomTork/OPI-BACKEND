export interface IRequest {
  pagination: {
    page: number;
    pageSize: number;
  };
  author?: string;
  release_year?: number;
  name?: string;
  description?: string;
  cense?: number;
}