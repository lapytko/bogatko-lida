export default ({ env }) => ({
  head: {
    favicon: '/favicon.ico',
  },
  theme: {
    colors: {
      primary100: '#fef3f2',
      primary200: '#fde8e6',
      primary500: '#e85d4f',
      primary600: '#d14a3d',
      primary700: '#b83d32',
    },
  },
  preview: {
    enabled: true,
    url: env('FRONTEND_URL', 'http://localhost:3000'),
    paths: {
      homepage: '/',
      service: '/services/:slug',
      portfolioWork: '/portfolio/:id',
      trainingCourse: '/training/:id',
    },
  },
  serveAdminPanel: true,
  auth: {
    secret: env('ADMIN_JWT_SECRET'),
  },
});