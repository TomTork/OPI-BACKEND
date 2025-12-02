export async function getLibraries() {
  return await strapi.documents('api::library.library').findMany({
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