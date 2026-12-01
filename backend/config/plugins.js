export default ({ env }) => ({
  upload: {
    config: {
      provider: 'local',
      providerOptions: {
        sizeLimit: 10 * 1024 * 1024,
      },
      actionOptions: {
        upload: {
          allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
        },
        uploadStream: {
          allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
        },
      },
      breakpoints: {
        xlarge: 1920,
        large: 1280,
        medium: 768,
        small: 480,
        xsmall: 320,
      },
    },
  },
  'users-permissions': {
    config: {
      jwtSecret: env('JWT_SECRET'),
      register: {
        allowedFields: [],
      },
    },
  },
  i18n: {
    config: {
      locales: ['ru'],
      defaultLocale: 'ru',
    },
  },
});