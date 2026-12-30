import PageHeader from 'src/content/Blocks/ProfileCards/PageHeader';
import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Head from 'next/head';

import { Authenticated } from 'src/components/Authenticated';
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

import Block1 from 'src/content/Blocks/ProfileCards/Block1';
import Block2 from 'src/content/Blocks/ProfileCards/Block2';
import Block3 from 'src/content/Blocks/ProfileCards/Block3';
import Block4 from 'src/content/Blocks/ProfileCards/Block4';
import Block5 from 'src/content/Blocks/ProfileCards/Block5';
import Block6 from 'src/content/Blocks/ProfileCards/Block6';
import Block7 from 'src/content/Blocks/ProfileCards/Block7';
import Block8 from 'src/content/Blocks/ProfileCards/Block8';
import Block9 from 'src/content/Blocks/ProfileCards/Block9';
import Block10 from 'src/content/Blocks/ProfileCards/Block10';
import Block11 from 'src/content/Blocks/ProfileCards/Block11';
import Block12 from 'src/content/Blocks/ProfileCards/Block12';
import Block13 from 'src/content/Blocks/ProfileCards/Block13';
import { Grid } from '@mui/material';

function DataDisplayProfileCards() {
  return (
    <>
      <Head>
        <title>Analytics Dashboard</title>
      </Head>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>
      <Grid
        container
        direction="row"
        spacing={4}
        sx={{
          justifyContent: 'center',
          alignItems: 'stretch',
          px: 4
        }}
      >
        <Grid size={12}>
          <Block1 />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Block2 />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Block3 />
        </Grid>
        <Grid size={12}>
          <Block4 />
        </Grid>
        <Grid size={12}>
          <Block5 />
        </Grid>
        <Grid size={12}>
          <Block6 />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Block7 />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Block8 />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Block9 />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Block10 />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Grid container spacing={4}>
            <Grid size={12}>
              <Block11 />
            </Grid>
            <Grid size={12}>
              <Block13 />
            </Grid>
          </Grid>
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Block12 />
        </Grid>
      </Grid>
      <Footer />
    </>
  );
}

DataDisplayProfileCards.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default DataDisplayProfileCards;
