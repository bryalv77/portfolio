import PageHeader from 'src/content/Dashboards/Banking/PageHeader';
import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';

import { Grid } from '@mui/material';

import Transfers from 'src/content/Dashboards/Banking/Transfers';
import Bills from 'src/content/Dashboards/Banking/Bills';
import Requests from 'src/content/Dashboards/Banking/Requests';
import Payments from 'src/content/Dashboards/Banking/Payments';
import MainAccount from 'src/content/Dashboards/Banking/MainAccount';
import SecondaryAccounts from 'src/content/Dashboards/Banking/SecondaryAccounts';
import Investments from 'src/content/Dashboards/Banking/Investments';
import TransactionsStatistics from 'src/content/Dashboards/Banking/TransactionsStatistics';

function DashboardBankingContent() {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>

      <Grid
        container
        direction="row"
        spacing={3}
        sx={{
          justifyContent: 'center',
          alignItems: 'stretch',
          px: 4
        }}
      >
        <Grid size={12}>
          <Grid
            container
            direction="row"
            spacing={3}
            sx={{
              justifyContent: 'center',
              alignItems: 'stretch'
            }}
          >
            <Grid
              size={{
                lg: 3,
                sm: 6,
                xs: 12
              }}
            >
              <Transfers />
            </Grid>
            <Grid
              size={{
                lg: 3,
                sm: 6,
                xs: 12
              }}
            >
              <Bills />
            </Grid>
            <Grid
              size={{
                lg: 3,
                sm: 6,
                xs: 12
              }}
            >
              <Requests />
            </Grid>
            <Grid
              size={{
                lg: 3,
                sm: 6,
                xs: 12
              }}
            >
              <Payments />
            </Grid>
          </Grid>
        </Grid>
        <Grid
          size={{
            md: 8,
            xs: 12
          }}
        >
          <MainAccount />
        </Grid>
        <Grid
          size={{
            md: 4,
            xs: 12
          }}
        >
          <SecondaryAccounts />
        </Grid>
        <Grid
          size={{
            lg: 5,
            md: 6,
            xs: 12
          }}
        >
          <Investments />
        </Grid>
        <Grid
          size={{
            lg: 7,
            md: 6,
            xs: 12
          }}
        >
          <TransactionsStatistics />
        </Grid>
      </Grid>
      <Footer />
    </>
  );
}

export default DashboardBankingContent;
