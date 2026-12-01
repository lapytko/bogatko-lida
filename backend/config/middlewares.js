export default ({ env }) => {
  const defaultOrigins = ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:3000'];
  const extra = (env('CORS_ORIGINS', '') || '').split(',').map(s => s.trim()).filter(Boolean);
  const origin = [...defaultOrigins, ...extra];
  return [
    'strapi::errors',
    'strapi::security',
    {
      name: 'strapi::cors',
      config: {
        headers: '*',
        origin,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        credentials: false,
        keepHeaderOnError: true,
      },
    },
    'strapi::poweredBy',
    'strapi::logger',
    'strapi::query',
    {
      name: 'strapi::body',
      config: {
        formLimit: '256kb',
        jsonLimit: '256kb',
        textLimit: '256kb',
        formidable: {
          maxFileSize: 10 * 1024 * 1024,
        },
      },
    },
    'strapi::session',
    'strapi::favicon',
    'strapi::public',
  ];
};