import PageHeader from 'src/content/Dashboards/Monitoring/PageHeader';
import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';

import { Grid } from '@mui/material';

import ResourcesAlarm from 'src/content/Dashboards/Monitoring/ResourcesAlarm';
import HealthStatus from 'src/content/Dashboards/Monitoring/HealthStatus';
import DatacenterClusters from 'src/content/Dashboards/Monitoring/DatacenterClusters';
import VirtualServers from 'src/content/Dashboards/Monitoring/VirtualServers';
import ActiveServers from 'src/content/Dashboards/Monitoring/ActiveServers';
import DataCenters from 'src/content/Dashboards/Monitoring/DataCenters';
import StorageUsage from 'src/content/Dashboards/Monitoring/StorageUsage';
import MemoryUsage from 'src/content/Dashboards/Monitoring/MemoryUsage';
import CpuUsage from 'src/content/Dashboards/Monitoring/CpuUsage';

function DashboardMonitoringContent() {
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
        <Grid
          size={{
            xs: 12,
            md: 6
          }}
        >
          <ResourcesAlarm />
        </Grid>
        <Grid
          size={{
            xs: 12,
            md: 6
          }}
        >
          <HealthStatus />
        </Grid>
        <Grid size={12}>
          <DatacenterClusters />
        </Grid>
        <Grid size={12}>
          <VirtualServers />
        </Grid>
        <Grid size={12}>
          <ActiveServers />
        </Grid>
        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 5
          }}
        >
          <DataCenters />
        </Grid>
        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3
          }}
        >
          <CpuUsage />
        </Grid>
        <Grid
          size={{
            xs: 12,
            sm: 12,
            md: 4
          }}
        >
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
                xs: 12,
                sm: 6,
                md: 12
              }}
            >
              <StorageUsage />
            </Grid>
            <Grid
              size={{
                xs: 12,
                sm: 6,
                md: 12
              }}
            >
              <MemoryUsage />
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      <Footer />
    </>
  );
}

export default DashboardMonitoringContent;
