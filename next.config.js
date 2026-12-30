const { withSentryConfig } = require('@sentry/nextjs/config');

const nextConfig = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },
  async redirects() {
    return [
      {
        source: '/dashboards/healthcare',
        destination: '/dashboards/healthcare/doctor',
        permanent: false
      },
      {
        source: '/dashboards',
        destination: '/dashboards/reports',
        permanent: false
      },
      {
        source: '/applications',
        destination: '/applications/file-manager',
        permanent: false
      },
      {
        source: '/blocks',
        destination: '/blocks/charts-large',
        permanent: false
      },
      {
        source: '/management',
        destination: '/management/users',
        permanent: false
      }
    ];
  }
};

module.exports = withSentryConfig(nextConfig, {
  authToken: process.env.SENTRY_AUTH_TOKEN,
  sourcemaps: {
    upload: Boolean(process.env.SENTRY_AUTH_TOKEN)
  },
  silent: true
});
