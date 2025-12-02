export async function getBook(documentId: string) {
  const data = await strapi.documents('api::book.book').findOne({
    documentId,
    fields: ['name', 'description', 'count', 'author', 'cense', 'count_page', 'ISBN', 'release'],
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
  });
  return {
    ...data,
    is_available: data.rents.length - data.count < 0,
  }
}
