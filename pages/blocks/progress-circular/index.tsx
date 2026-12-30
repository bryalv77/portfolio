import PageHeader from 'src/content/Blocks/ProgressCircular/PageHeader';
import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Head from 'next/head';

import { Authenticated } from 'src/components/Authenticated';
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

import Block1 from 'src/content/Blocks/ProgressCircular/Block1';
import Block2 from 'src/content/Blocks/ProgressCircular/Block2';
import Block3 from 'src/content/Blocks/ProgressCircular/Block3';
import Block4 from 'src/content/Blocks/ProgressCircular/Block4';
import Block5 from 'src/content/Blocks/ProgressCircular/Block5';
import Block6 from 'src/content/Blocks/ProgressCircular/Block6';
import Block7 from 'src/content/Blocks/ProgressCircular/Block7';
import Block8 from 'src/content/Blocks/ProgressCircular/Block8';
import { Grid } from '@mui/material';

function DataDisplayProgressCircular() {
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
        <Grid size={12}>
          <Block2 />
        </Grid>
        <Grid size={12}>
          <Block3 />
        </Grid>
        <Grid size={12}>
          <Block4 />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Block5 />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <Block6 />
        </Grid>
        <Grid size={12}>
          <Block7 />
        </Grid>
        <Grid size={12}>
          <Block8 />
        </Grid>
      </Grid>
      <Footer />
    </>
  );
}

DataDisplayProgressCircular.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default DataDisplayProgressCircular;
