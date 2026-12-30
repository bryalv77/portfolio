import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';

import { Grid } from '@mui/material';

import PageHeader from 'src/content/Dashboards/Healthcare/hospital/PageHeaderHospital';
import OverallStatus from 'src/content/Dashboards/Healthcare/hospital/OverallStatus';
import AppointmentsAlt from 'src/content/Dashboards/Healthcare/hospital/AppointmentsAlt';
import Surgeries from 'src/content/Dashboards/Healthcare/hospital/Surgeries';
import Doctors from 'src/content/Dashboards/Healthcare/hospital/Doctors';
import Departments from 'src/content/Dashboards/Healthcare/hospital/Departments';
import RecentPatients from 'src/content/Dashboards/Healthcare/hospital/RecentPatients';
import Notifications from 'src/content/Dashboards/Healthcare/hospital/Notifications';
import UpcomingConsults from 'src/content/Dashboards/Healthcare/hospital/UpcomingConsults';

function DashboardHospitalViewContent() {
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
            lg: 8,
            xs: 12
          }}
        >
          <OverallStatus />
        </Grid>
        <Grid
          size={{
            lg: 4,
            xs: 12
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
                lg: 12,
                md: 6,
                xs: 12
              }}
            >
              <AppointmentsAlt />
            </Grid>
            <Grid
              size={{
                lg: 12,
                md: 6,
                xs: 12
              }}
            >
              <Surgeries />
            </Grid>
          </Grid>
        </Grid>
        <Grid
          size={{
            md: 6,
            lg: 5,
            xs: 12
          }}
        >
          <Doctors />
        </Grid>
        <Grid
          size={{
            md: 6,
            lg: 7,
            xs: 12
          }}
        >
          <Departments />
        </Grid>
        <Grid size={12}>
          <RecentPatients />
        </Grid>
        <Grid
          size={{
            md: 6,
            lg: 7,
            xs: 12
          }}
        >
          <Notifications />
        </Grid>
        <Grid
          size={{
            md: 6,
            lg: 5,
            xs: 12
          }}
        >
          <UpcomingConsults />
        </Grid>
      </Grid>
      <Footer />
    </>
  );
}

export default DashboardHospitalViewContent;
