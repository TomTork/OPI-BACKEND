export async function getLibrary(documentId: string) {
  return await strapi.documents('api::library.library').findOne({
    documentId,
    fields: ['name', 'phone_number', 'address'],
    populate: {
      WorkSchedule: {
        fields: ['close', 'open'],
      },
      Event: {
        fields: ['description', 'date', 'header'],
        populate: {
          preview: {
            fields: ['url'],
          },
        },
      },
    },
  });
}