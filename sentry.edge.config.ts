import * as Sentry from '@sentry/nextjs';

const DSN =
  process.env.NEXT_PUBLIC_SENTRY_DSN ||
  process.env.SENTRY_DSN ||
  'https://0ab87181c809d005c6e26c07b223b140@o4512526793703424.ingest.de.sentry.io/4512526866120784';

Sentry.init({
  dsn: DSN,
  environment: process.env.NODE_ENV === 'production' ? 'production' : 'development',
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    httpBodies: [],
    urlQueryParams: false,
    graphQL: { document: false, variables: false },
    genAI: { inputs: false, outputs: false },
    mcp: { inputs: false, outputs: false },
    databaseQueryData: false,
    queues: false,
    hostName: false,
    stackFrameVariables: false
  },
  tracesSampleRate: 0.2,
  initialScope: {
    tags: { service: 'portfolio' }
  },
  integrations: [
    Sentry.consoleLoggingIntegration({ levels: ['warn', 'error'] })
  ]
});
