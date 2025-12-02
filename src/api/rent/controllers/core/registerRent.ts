import type {IRent} from "../../../../../types/rent/IRent";
import {checkAdminRights} from "../../../../helper/checkAdminRights";

export async function registerRent(rent: IRent, token: string) {
  if (await checkAdminRights(token)) {
    if (rent.rent) {
      const currentRent = await strapi.documents('api::rent.rent').findOne({
        documentId: rent.rent,
        fields: ['id'],
        populate: {
          books: {
            fields: ['id'],
          },
          client: {
            fields: ['id'],
          },
        },
      });
      return await strapi.documents('api::rent.rent').update({
        documentId: rent.rent,
        data: {
          start: rent.start ?? undefined,
          end: rent.end ?? undefined,
          mark: rent.mark ?? undefined,
          books: Array.from(new Set((
            currentRent.books.map((it) => it.documentId)).concat(...rent.books)
          )) ?? undefined,
          client: rent.client ?? undefined,
        },
        status: 'published',
      });
    } else {
      return await strapi.documents('api::rent.rent').create({
        data: {
          start: rent.start ?? undefined,
          end: rent.end ?? undefined,
          mark: rent.mark ?? undefined,
          client: rent.client ?? undefined,
          books: rent.books ?? undefined,
        },
        status: 'published',
      });
    }
  }
}