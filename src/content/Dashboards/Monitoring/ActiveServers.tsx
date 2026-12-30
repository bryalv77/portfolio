import {
  Card,
  CardHeader,
  Grid,
  Divider,
  Alert,
  List,
  ListItem,
  Box,
  ListItemAvatar,
  ListItemText,
  Typography,
  useTheme,
  styled
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import Label from 'src/components/Label';
import Text from 'src/components/Text';

import { DE } from 'country-flag-icons/react/3x2';
import { US } from 'country-flag-icons/react/3x2';
import { ES } from 'country-flag-icons/react/3x2';
import { FR } from 'country-flag-icons/react/3x2';
import { Chart } from 'src/components/Chart';
import type { ApexOptions } from 'apexcharts';

const ListItemWrapper = styled(ListItem)(
  ({ theme }) => `
        border-radius: 0;
        padding: ${theme.spacing(2)};
`
);

function ActiveServers() {
  const { t }: { t: any } = useTranslation();
  const theme = useTheme();

  const chartOptions: ApexOptions = {
    stroke: {
      curve: 'straight',
      width: [0, 5]
    },
    theme: {
      mode: theme.palette.mode
    },
    chart: {
      background: 'transparent',
      toolbar: {
        show: false
      },
      zoom: {
        enabled: false
      }
    },
    markers: {
      hover: {
        sizeOffset: 2
      },
      shape: 'square',
      size: 6,
      strokeWidth: 3,
      strokeOpacity: 1,
      strokeColors: theme.colors.error.dark,
      colors: [theme.colors.alpha.white[100]]
    },
    colors: [theme.colors.warning.light, theme.colors.error.light],
    fill: {
      opacity: 1
    },
    states: {
      hover: {
        filter: {
          type: 'none'
        }
      },
      active: {
        filter: {
          type: 'none'
        }
      }
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 10,
        columnWidth: '28%'
      }
    },
    labels: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec'
    ],
    dataLabels: {
      enabled: false
    },
    grid: {
      show: false
    },
    legend: {
      show: false
    },
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      labels: {
        style: {
          colors: theme.palette.text.secondary
        }
      }
    },
    yaxis: {
      show: false,
      tickAmount: 6,
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      labels: {
        style: {
          colors: theme.palette.text.secondary
        }
      }
    }
  };

  const chartData = [
    {
      name: 'Completed',
      type: 'column',
      data: [1008, 940, 1010, 821, 1035, 1030, 957, 926, 993, 1021, 997, 879]
    },
    {
      name: 'Cancelled',
      type: 'line',
      data: [648, 745, 897, 743, 635, 842, 811, 696, 878, 987, 747, 731]
    }
  ];

  return (
    <Card>
      <CardHeader title={t('Active Servers')} />
      <Divider />
      <Grid container>
        <Grid
          size={{
            xs: 12,
            md: 'grow'
          }}
        >
          <List disablePadding component="div">
            <ListItemWrapper>
              <ListItemAvatar
                sx={{
                  minWidth: '36px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <DE title="Germany" />
              </ListItemAvatar>
              <ListItemText
                primary="Frankfurt"
                secondary="material-ui.com"
                slotProps={{
                  primary: { variant: 'h5' },
                  secondary: { variant: 'subtitle1' }
                }}
              />

              <Box
                sx={{
                  textAlign: 'right'
                }}
              >
                <Label color="success">{t('active')}</Label>
                <Typography
                  align="right"
                  variant="body2"
                  noWrap
                  sx={{
                    color: 'text.secondary',
                    pt: 0.5
                  }}
                >
                  {t('Page Load')}:{' '}
                  <Text color="black">
                    <b>36ms</b>
                  </Text>
                </Typography>
              </Box>
            </ListItemWrapper>
            <Divider />
            <ListItemWrapper>
              <ListItemAvatar
                sx={{
                  minWidth: '36px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <US title="USA" />
              </ListItemAvatar>
              <ListItemText
                primary="San Francisco"
                secondary="google.com"
                slotProps={{
                  primary: { variant: 'h5' },
                  secondary: { variant: 'subtitle1' }
                }}
              />

              <Box
                sx={{
                  textAlign: 'right'
                }}
              >
                <Label color="warning">{t('provisioning')}</Label>
                <Typography
                  align="right"
                  variant="body2"
                  noWrap
                  sx={{
                    color: 'text.secondary',
                    pt: 0.5
                  }}
                >
                  {t('Page Load')}:{' '}
                  <Text color="black">
                    <b>255ms</b>
                  </Text>
                </Typography>
              </Box>
            </ListItemWrapper>
            <Divider />
            <ListItemWrapper>
              <ListItemAvatar
                sx={{
                  minWidth: '36px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <ES title="Spain" />
              </ListItemAvatar>
              <ListItemText
                primary="Barcelona"
                secondary="example.xyz"
                slotProps={{
                  primary: { variant: 'h5' },
                  secondary: { variant: 'subtitle1' }
                }}
              />

              <Box
                sx={{
                  textAlign: 'right'
                }}
              >
                <Label color="error">{t('high risk')}</Label>
                <Typography
                  align="right"
                  variant="body2"
                  noWrap
                  sx={{
                    color: 'text.secondary',
                    pt: 0.5
                  }}
                >
                  {t('Page Load')}:{' '}
                  <Text color="black">
                    <b>387ms</b>
                  </Text>
                </Typography>
              </Box>
            </ListItemWrapper>
            <Divider />
            <ListItemWrapper>
              <ListItemAvatar
                sx={{
                  minWidth: '36px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <FR title="France" />
              </ListItemAvatar>
              <ListItemText
                primary="Toulouse"
                secondary="city.example"
                slotProps={{
                  primary: { variant: 'h5' },
                  secondary: { variant: 'subtitle1' }
                }}
              />

              <Box
                sx={{
                  textAlign: 'right'
                }}
              >
                <Label color="error">{t('high risk')}</Label>
                <Typography
                  align="right"
                  variant="body2"
                  noWrap
                  sx={{
                    color: 'text.secondary',
                    pt: 0.5
                  }}
                >
                  {t('Page Load')}:{' '}
                  <Text color="black">
                    <b>456ms</b>
                  </Text>
                </Typography>
              </Box>
            </ListItemWrapper>
          </List>
        </Grid>
        <Divider orientation="vertical" flexItem />
        <Grid
          size={{
            xs: 12,
            md: 'grow'
          }}
        >
          <Box
            sx={{
              p: 3,
              height: '100%',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <Alert severity="warning">
              {t('Too many servers have problems starting!')}
            </Alert>

            <Chart
              options={chartOptions}
              series={chartData}
              type="line"
              height={244}
            />
          </Box>
        </Grid>
      </Grid>
    </Card>
  );
}

export default ActiveServers;
