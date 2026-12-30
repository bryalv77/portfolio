import PageHeader from 'src/content/Dashboards/Crypto/PageHeader';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Footer from 'src/components/Footer';

import { Grid } from '@mui/material';

import AccountBalance from 'src/content/Dashboards/Crypto/AccountBalance';
import Wallets from 'src/content/Dashboards/Crypto/Wallets';
import AccountSecurity from 'src/content/Dashboards/Crypto/AccountSecurity';
import RecentOrders from 'src/content/Dashboards/Crypto/RecentOrders';
import WatchList from 'src/content/Dashboards/Crypto/WatchList';

function DashboardCryptoContent() {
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
          <AccountBalance />
        </Grid>
        <Grid
          size={{
            lg: 8,
            xs: 12
          }}
        >
          <Wallets />
        </Grid>
        <Grid
          size={{
            lg: 4,
            xs: 12
          }}
        >
          <AccountSecurity />
        </Grid>
        <Grid size={12}>
          <RecentOrders />
        </Grid>
        <Grid size={12}>
          <WatchList />
        </Grid>
      </Grid>

      <Footer />
    </>
  );
}

export default DashboardCryptoContent;
