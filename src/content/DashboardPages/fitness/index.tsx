import dynamic from 'next/dynamic';

import PageHeader from 'src/content/Dashboards/Fitness/PageHeader';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Footer from 'src/components/Footer';

import { Grid } from '@mui/material';

import Steps from 'src/content/Dashboards/Fitness/Steps';
import Energy from 'src/content/Dashboards/Fitness/Energy';
import Water from 'src/content/Dashboards/Fitness/Water';
import Calories from 'src/content/Dashboards/Fitness/Calories';
import Activity from 'src/content/Dashboards/Fitness/Activity';
import UpcomingEvents from 'src/content/Dashboards/Fitness/UpcomingEvents';
import ProfileGoals from 'src/content/Dashboards/Fitness/ProfileGoals';
import CaloriesAlt from 'src/content/Dashboards/Fitness/CaloriesAlt';
import ProteinAlt from 'src/content/Dashboards/Fitness/ProteinAlt';
import CarbsAlt from 'src/content/Dashboards/Fitness/CarbsAlt';
import FatAlt from 'src/content/Dashboards/Fitness/FatAlt';
import Parameters from 'src/content/Dashboards/Fitness/Parameters';

const TrainingPrograms = dynamic(
  () => import('src/content/Dashboards/Fitness/TrainingPrograms'),
  { ssr: true }
);

const MonthlyGoalsTarget = dynamic(
  () => import('src/content/Dashboards/Fitness/MonthlyGoalsTarget'),
  { ssr: true }
);

function DashboardFitnessContent() {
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
            lg: 6,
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
                sm: 6,
                md: 3,
                lg: 6,
                xs: 12
              }}
            >
              <Steps />
            </Grid>
            <Grid
              size={{
                sm: 6,
                md: 3,
                lg: 6,
                xs: 12
              }}
            >
              <Energy />
            </Grid>
            <Grid
              size={{
                sm: 6,
                md: 3,
                lg: 6,
                xs: 12
              }}
            >
              <Water />
            </Grid>
            <Grid
              size={{
                sm: 6,
                md: 3,
                lg: 6,
                xs: 12
              }}
            >
              <Calories />
            </Grid>
          </Grid>
        </Grid>
        <Grid
          size={{
            lg: 6,
            xs: 12
          }}
        >
          <Activity />
        </Grid>
        <Grid size={12}>
          <TrainingPrograms />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <UpcomingEvents />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <ProfileGoals />
        </Grid>
        <Grid
          size={{
            md: 6,
            xs: 12
          }}
        >
          <MonthlyGoalsTarget />
        </Grid>
        <Grid
          size={{
            md: 6,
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
                sm: 6,
                xs: 12
              }}
            >
              <CaloriesAlt />
            </Grid>
            <Grid
              size={{
                sm: 6,
                xs: 12
              }}
            >
              <ProteinAlt />
            </Grid>
            <Grid
              size={{
                sm: 6,
                xs: 12
              }}
            >
              <CarbsAlt />
            </Grid>
            <Grid
              size={{
                sm: 6,
                xs: 12
              }}
            >
              <FatAlt />
            </Grid>
          </Grid>
        </Grid>
        <Grid size={12}>
          <Parameters />
        </Grid>
      </Grid>

      <Footer />
    </>
  );
}

export default DashboardFitnessContent;
