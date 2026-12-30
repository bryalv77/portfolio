import PageHeader from 'src/content/Blocks/ComposedCards/PageHeader';
import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Head from 'next/head';

import { Authenticated } from 'src/components/Authenticated';
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

import Block1 from 'src/content/Blocks/ComposedCards/Block1';
import Block2 from 'src/content/Blocks/ComposedCards/Block2';
import Block3 from 'src/content/Blocks/ComposedCards/Block3';
import Block4 from 'src/content/Blocks/ComposedCards/Block4';
import Block5 from 'src/content/Blocks/ComposedCards/Block5';
import Block6 from 'src/content/Blocks/ComposedCards/Block6';
import Block7 from 'src/content/Blocks/ComposedCards/Block7';
import Block8 from 'src/content/Blocks/ComposedCards/Block8';
import Block9 from 'src/content/Blocks/ComposedCards/Block9';
import { Grid } from '@mui/material';

function DataDisplayComposedCards() {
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
            lg: 8,
            xs: 12
          }}
        >
          <Block1 />
        </Grid>
        <Grid
          size={{
            lg: 4,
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
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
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
        <Grid size={12}>
          <Block9 />
        </Grid>
      </Grid>
      <Footer />
    </>
  );
}

DataDisplayComposedCards.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default DataDisplayComposedCards;
