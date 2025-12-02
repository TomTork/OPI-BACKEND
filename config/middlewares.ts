export default [
  'strapi::logger',
  'strapi::errors',
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
  {
    name: 'strapi::body',
    config: {
      jsonLimit: '512mb',
      textLimit: '512mb',
      formLimit: '512mb',
      multipart: true,
      formidable: {
        maxFileSize: 512 * 1024 * 1024,
      },
    },
  },
  ...(process.env.YC_ENABLED === 'true' || process.env.YC_ENABLED === undefined
    ? [
      {
        name: 'strapi::security',
        config: {
          contentSecurityPolicy: {
            useDefaults: true,
            directives: {
              'connect-src': ["'self'", 'https:'],
              'script-src': [
                "'self'",
                'unsafe-inline',
                'https://*.basemaps.cartocdn.com',
                'https://b.tile.openstreetmap.org',
              ],
              'img-src': [
                "'self'",
                'data:',
                'unsafe-inline',
                'https://*.basemaps.cartocdn.com',
                '*.basemaps.cartocdn.com',
                'https://unpkg.com/leaflet@1.9.4/dist/images/',
                'https://*.tile.openstreetmap.org',
                '*.tile.openstreetmap.org',
                'blob:',
                'market-assets.strapi.io',
                `https://${process.env.YC_BUCKET}.storage.yandexcloud.net`,
              ],
              'media-src': [
                "'self'",
                'data:',
                'blob:',
                'https://*.basemaps.cartocdn.com',
                'https://tile.openstreetmap.org',
                '*.tile.openstreetmap.org',
                'market-assets.strapi.io',
                `https://${process.env.YC_BUCKET}.storage.yandexcloud.net`,
              ],
              upgradeInsecureRequests: null,
            },
          },
        },
      },
    ]
    : [
      {
        name: 'strapi::security',
        config: {},
      },
    ]),
];
