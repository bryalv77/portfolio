import {
  Container,
  Grid,
  ListItemText,
  ListItem,
  List,
  Divider,
  Typography
} from '@mui/material';
import type { ReactElement } from 'react';
import DocsLayout from 'src/layouts/DocsLayout';
import Head from 'next/head';
import { dependencies } from '../../../package.json';
import PageHeader from 'src/components/PageHeaderDocs';

function Dependencies() {
  return (
    <>
      <Head>
        <title>
          Dependencies - Tokyo White NextJS Typescript Admin Dashboard
        </title>
      </Head>
      <Container maxWidth={false}>
        <Grid container spacing={4}>
          <Grid size={12}>
            <PageHeader heading="Dependencies" subheading="" />
          </Grid>
          <Grid size={12}>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              At it's core, Tokyo White NextJS Typescript Admin Dashboard is
              powered by <code>React</code>, <code>Typescript</code>,{' '}
              <code>@emotion/react</code>, <code>MUI (Material-UI)</code> and{' '}
              <code>NextJS</code>.
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              All dependencies are defined under the root folder, in{' '}
              <code>package.json</code> file. We periodically check and update
              these dependencies with their latest versions to ensure maximum
              compatibility and security.
            </Typography>
            <br />
            <Typography variant="h2" sx={{ mb: 2 }}>
              Core Dependencies
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              These dependencies should not be removed from the progress
              regardless of which page you keep or remove from the downloaded
              template files. They represent the core of the whole project and
              removing any of them will cause an error somewhere in the
              template.
            </Typography>
            <List>
              <ListItem>
                <ListItemText
                  primary="@mui/material"
                  secondary={dependencies['@mui/material']}
                />
              </ListItem>
              <Divider component="li" />
              <ListItem>
                <ListItemText
                  primary="@mui/icons-material"
                  secondary={dependencies['@mui/icons-material']}
                />
              </ListItem>
              <Divider component="li" />
              <ListItem>
                <ListItemText
                  primary="@mui/lab"
                  secondary={dependencies['@mui/lab']}
                />
              </ListItem>
              <Divider component="li" />
              <ListItem>
                <ListItemText
                  primary="react"
                  secondary={dependencies['react']}
                />
              </ListItem>
              <Divider component="li" />
              <ListItem>
                <ListItemText
                  primary="react-dom"
                  secondary={dependencies['react-dom']}
                />
              </ListItem>
              <Divider component="li" />
              <ListItem>
                <ListItemText primary="next" secondary={dependencies['next']} />
              </ListItem>
            </List>
            <br />
            <Typography variant="h2" sx={{ mb: 2 }}>
              Unused Dependencies
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              Some dependencies are only used for certain pages or sections.
              Based on the pages/sections you'll be using from the Tokyo React
              Admin Dashboard template, you can remove the unused dependencies
              in order to keep things as fast and clean as possible.
            </Typography>
            <Typography
              sx={{
                marginBottom: '16px',
                fontSize: 17,
                lineHeight: 1.7
              }}
            >
              For example, if you are not going to use the "Projects Board"
              application, you can remove the <code>@hello-pangea/dnd</code>{' '}
              dependency as that is only used for that specific section.
            </Typography>
            <br />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default Dependencies;

Dependencies.getLayout = function getLayout(page: ReactElement) {
  return <DocsLayout>{page}</DocsLayout>;
};
