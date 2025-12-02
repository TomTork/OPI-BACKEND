import {IRequest} from "../../../../../types/book/IRequest";
import {missingPagination} from "../../../../helper/errors/missingPagination";

export async function getBooks(query: IRequest) {
  if (!query.pagination || !query.pagination.page || !query.pagination.pageSize) return missingPagination;
  const filters: any = {
    $or: [],
  };
  if (query.author) {
    filters.$or.push({
      author: {
        $contains: query.author,
      },
    });
  }
  if (query.cense) {
    filters.$or.push({
      cense: {
        $eq: query.cense,
      },
    });
  }
  if (query.name) {
    filters.$or.push({
      name: {
        $contains: query.name,
      },
    });
  }
  if (query.description) {
    filters.$or.push({
      description: {
        $contains: query.description,
      },
    });
  }
  if (query.release_year) {
    filters.$or.push({
      release: {
        $gte: `01-01-${query.release_year}`,
      },
    });
    filters.$or.push({
      release: {
        $lte: `31-12-${query.release_year}`,
      },
    });
  }
  return (await strapi.documents('api::book.book').findMany({
    start: (query.pagination.page - 1) * query.pagination.pageSize,
    limit: query.pagination.pageSize,
    status: 'published',
    fields: ['name', 'description', 'count', 'author', 'cense', 'count_page', 'ISBN', 'release'],
    filters,
    populate: {
      rents: {
        fields: ['end', 'mark', 'start'],
      },
      libraries: {
        fields: ['name', 'address', 'phone_number'],
      },
      photos: {
        fields: ['url'],
      },
    },
  })).map((book) => {
    return {
      ...book,
      is_available: book.rents.length - book.count <= 0,
    }
  })
}
