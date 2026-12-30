import PageHeader from 'src/content/Blocks/SparklinesSmall/PageHeader';
import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Head from 'next/head';

import { Authenticated } from 'src/components/Authenticated';
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

import Block1 from 'src/content/Blocks/SparklinesSmall/Block1';
import Block2 from 'src/content/Blocks/SparklinesSmall/Block2';
import Block3 from 'src/content/Blocks/SparklinesSmall/Block3';
import Block4 from 'src/content/Blocks/SparklinesSmall/Block4';
import Block5 from 'src/content/Blocks/SparklinesSmall/Block5';
import Block6 from 'src/content/Blocks/SparklinesSmall/Block6';
import Block7 from 'src/content/Blocks/SparklinesSmall/Block7';
import Block8 from 'src/content/Blocks/SparklinesSmall/Block8';
import { Grid } from '@mui/material';

function DataDisplaySparklinesSmall() {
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
      </Grid>
      <Footer />
    </>
  );
}

DataDisplaySparklinesSmall.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default DataDisplaySparklinesSmall;
