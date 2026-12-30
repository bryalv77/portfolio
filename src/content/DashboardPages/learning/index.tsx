import dynamic from 'next/dynamic';

import PageHeader from 'src/content/Dashboards/Learning/PageHeader';
import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';

import { Grid } from '@mui/material';

import TimeSpent from 'src/content/Dashboards/Learning/TimeSpent';
import TopTrainers from 'src/content/Dashboards/Learning/TopTrainers';
import Leaderboard from 'src/content/Dashboards/Learning/Leaderboard';
import RecentCourses from 'src/content/Dashboards/Learning/RecentCourses';

const UpcomingConferences = dynamic(
  () => import('src/content/Dashboards/Learning/UpcomingConferences'),
  { ssr: true }
);

function DashboardLearningContent() {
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
          <TimeSpent />
        </Grid>
        <Grid
          size={{
            xs: 12,
            md: 6
          }}
        >
          <TopTrainers />
        </Grid>
        <Grid
          size={{
            xs: 12,
            md: 6
          }}
        >
          <Leaderboard />
        </Grid>
        <Grid size={12}>
          <UpcomingConferences />
        </Grid>
        <Grid size={12}>
          <RecentCourses />
        </Grid>
      </Grid>

      <Footer />
    </>
  );
}

export default DashboardLearningContent;
