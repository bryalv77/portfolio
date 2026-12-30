import Head from 'next/head';

import DocsLayout from 'src/layouts/DocsLayout';

import { Container, Grid, Typography } from '@mui/material';

import PageHeader from 'src/components/PageHeaderDocs';

function Introduction() {
  return (
    <>
      <Head>
        <title>
          Introduction - Tokyo White NextJS Typescript Admin Dashboard
        </title>
      </Head>
      <Container maxWidth={false}>
        <Grid container spacing={3}>
          <Grid size={12}>
            <PageHeader heading="Introduction" subheading="" />
          </Grid>
          <Grid size={12}>
            <Typography sx={{ mb: 2 }} variant="h2">
              Welcome
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              Tokyo White NextJS Typescript Admin Dashboard includes multiple
              pages that can be used to give you a head start when you start developing a web app.
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              You can inspect page performance in the Lighthouse tab of Chrome DevTools.
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              We designed multiple color schemes that can be switched from the
              Settings button in the live preview screen corner.
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              The documentation includes basic examples on how to work with the
              template or how to remove certain parts that you will not be using
              in your production application.
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              Tokyo White NextJS Typescript Admin Dashboard is built for
              <code>NextJS</code> from Vercel. Next.js gives you the best
              developer experience with all the features you need for
              production: hybrid static &amp; server rendering, TypeScript
              support, smart bundling, route pre-fetching, and more. No config
              needed. Find out more about it here: https://nextjs.org/
            </Typography>
            <br />
            <Typography sx={{ mb: 2 }} variant="h2">
              Feedback
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              We try to constantly improve all our products. Any feedback or
              suggestions you might have will help us a lot in developing the
              next release. If you have any suggestions, bugs report or issue,
              you can open a ticket by sending an email to
              <code>support@bloomui.freshdesk.com</code>
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

Introduction.getLayout = (page) => <DocsLayout>{page}</DocsLayout>;

export default Introduction;
