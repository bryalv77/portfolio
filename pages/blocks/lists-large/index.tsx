import PageHeader from 'src/content/Blocks/ListsLarge/PageHeader';
import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Head from 'next/head';

import { Authenticated } from 'src/components/Authenticated';
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

import Block1 from 'src/content/Blocks/ListsLarge/Block1';
import Block2 from 'src/content/Blocks/ListsLarge/Block2';
import Block3 from 'src/content/Blocks/ListsLarge/Block3';
import Block4 from 'src/content/Blocks/ListsLarge/Block4';
import Block5 from 'src/content/Blocks/ListsLarge/Block5';
import Block6 from 'src/content/Blocks/ListsLarge/Block6';
import Block7 from 'src/content/Blocks/ListsLarge/Block7';
import Block8 from 'src/content/Blocks/ListsLarge/Block8';
import Block9 from 'src/content/Blocks/ListsLarge/Block9';
import Block10 from 'src/content/Blocks/ListsLarge/Block10';
import Block11 from 'src/content/Blocks/ListsLarge/Block11';
import Block12 from 'src/content/Blocks/ListsLarge/Block12';
import { Grid } from '@mui/material';

function DataDisplayListsLarge() {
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
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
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
            md: 5,
            xs: 12
          }}
        >
          <Block3 />
        </Grid>
        <Grid
          size={{
            md: 7,
            xs: 12
          }}
        >
          <Block4 />
        </Grid>
        <Grid
          size={{
            md: 7,
            xs: 12
          }}
        >
          <Block5 />
        </Grid>
        <Grid
          size={{
            md: 5,
            xs: 12
          }}
        >
          <Block6 />
        </Grid>
        <Grid
          size={{
            lg: 5,
            xs: 12
          }}
        >
          <Block7 />
        </Grid>
        <Grid
          size={{
            lg: 7,
            xs: 12
          }}
        >
          <Block8 />
        </Grid>
        <Grid
          size={{
            md: 4,
            xs: 12
          }}
        >
          <Block9 />
        </Grid>
        <Grid
          size={{
            md: 4,
            xs: 12
          }}
        >
          <Block10 />
        </Grid>
        <Grid
          size={{
            md: 4,
            xs: 12
          }}
        >
          <Block11 />
        </Grid>
        <Grid size={12}>
          <Block12 />
        </Grid>
      </Grid>
      <Footer />
    </>
  );
}

DataDisplayListsLarge.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default DataDisplayListsLarge;
