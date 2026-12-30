import { useTranslation } from 'react-i18next';
import { ChangeEvent } from 'react';
import { useUrlTab } from 'src/hooks/useUrlTab';
import Link from 'src/components/Link';
import {
  Box,
  Grid,
  Container,
  Card,
  Avatar,
  ListItem,
  ListItemText,
  List,
  ListItemAvatar,
  Typography,
  Divider,
  Button,
  Tabs,
  Tab,
  Tooltip,
  styled
} from '@mui/material';

import Text from 'src/components/Text';
import LaunchTwoToneIcon from '@mui/icons-material/LaunchTwoTone';
import CheckTwoToneIcon from '@mui/icons-material/CheckTwoTone';
import { DE } from 'country-flag-icons/react/3x2';
import { US } from 'country-flag-icons/react/3x2';
import { ES } from 'country-flag-icons/react/3x2';
import { FR } from 'country-flag-icons/react/3x2';
import { CN } from 'country-flag-icons/react/3x2';
import { AE } from 'country-flag-icons/react/3x2';
import ActiveReferrals from 'src/content/Dashboards/Analytics/ActiveReferrals';
import MonthlyGoalsTarget from 'src/content/Dashboards/Fitness/MonthlyGoalsTarget';
import Transfers from 'src/content/Dashboards/Banking/Transfers';
import RecentTransactions from 'src/content/Dashboards/Commerce/RecentTransactions';
import Thermostat from 'src/content/Dashboards/Automation/Thermostat';
import AccountSecurity from 'src/content/Dashboards/Crypto/AccountSecurity';
import AppointmentsAlt from 'src/content/Dashboards/Healthcare/hospital/AppointmentsAlt';
import UnresolvedTickets from 'src/content/Dashboards/Helpdesk/UnresolvedTickets';
import ResourcesAlarm from 'src/content/Dashboards/Monitoring/ResourcesAlarm';
import Performance from 'src/content/Dashboards/Tasks/Performance';

const AvatarSuccess = styled(Avatar)(
  ({ theme }) => `
    background: ${theme.colors.success.light};
    width: ${theme.spacing(4)};
    height: ${theme.spacing(4)};
`
);

const BoxRtl = styled(Box)(
  ({ theme }) => `
    background: ${theme.colors.alpha.white[100]};
`
);

const CardImageWrapper = styled(Card)(
  () => `
    display: flex;
    position: relative;
    z-index: 6;

    img {
      width: 100%;
      height: auto;
    }
`
);

const CardImg = styled(Card)(
  ({ theme }) => `
    position: absolute;
    border-radius: 100%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid ${theme.colors.alpha.black[10]};
    transition: ${theme.transitions.create(['border'])};

    &:hover {
      border-color: ${theme.colors.primary.main};
    }
`
);

const TypographyH1Primary = styled(Typography)(
  ({ theme }) => `
    font-size: ${theme.typography.pxToRem(36)};
`
);

const TypographyH2 = styled(Typography)(
  ({ theme }) => `
    font-size: ${theme.typography.pxToRem(17)};
`
);

const BoxHighlights = styled(Box)(
  () => `
    position: relative;
    z-index: 5;
`
);

const BlowWrapper = styled(Box)(
  ({ theme }) => `
    position: relative;
    margin-top: ${theme.spacing(5)};
`
);



const ScreenshotWrapper = styled(Card)(
  ({ theme }) => `
    perspective: 700px;
    display: flex;
    overflow: visible;
    background: ${theme.palette.background.default};
`
);

const Screenshot = styled('img')(
  ({ theme }) => `
    width: 100%;
    height: auto;
    transform: rotateY(-35deg);
    border-radius: ${theme.general.borderRadius};
`
);

const TypographyHeading = styled(Typography)(
  ({ theme }) => `
    font-size: ${theme.typography.pxToRem(36)};
`
);

const TypographySubHeading = styled(Typography)(
  ({ theme }) => `
    font-size: ${theme.typography.pxToRem(17)};
`
);

const TypographyFeature = styled(Typography)(
  ({ theme }) => `
    font-size: ${theme.typography.pxToRem(50)};
    color: ${theme.colors.primary.main};
    font-weight: bold;
    margin-bottom: -${theme.spacing(1)};
    display: block;
`
);

const AvatarWrapperSuccess = styled(Avatar)(
  ({ theme }) => `
      background-color: ${theme.colors.success.lighter};
      color:  ${theme.colors.success.main};
`
);
const TabsContainerWrapper = styled(Box)(
  ({ theme }) => `

  .MuiTabs-root {
    height: 54px;
    min-height: 54px;

    .MuiTabs-flexContainer {
      justify-content: center;
    }
  }

  .MuiTabs-indicator {
    min-height: 54px;
    height: 54px;
    box-shadow: none;
    border-radius: 50px;
    border: 0;
    background: ${theme.colors.primary.main};
  }

  .MuiTab-root {
    &.MuiButtonBase-root {
        position: relative;
        height: 54px;
        min-height: 54px;
        border-radius: 50px;
        font-size: ${theme.typography.pxToRem(16)};
        color: ${theme.colors.primary.main};
        padding: 0 ${theme.spacing(4)};

        .MuiTouchRipple-root {
          opacity: 0;
        }

        &:hover {
          color: ${theme.colors.alpha.black[100]};
        }
    }

    &.Mui-selected {
        color: ${theme.colors.alpha.white[100]};

        &:hover {
          color: ${theme.colors.alpha.white[100]};
        }
    }
}
`
);

const BoxLayouts = styled(Box)(
  ({ theme }) => `
      background: ${theme.colors.gradients.blue1};
      padding: ${theme.spacing(16, 0)};
      margin: ${theme.spacing(10, 0, 0)};
      position: relative;

      .typo-heading,
      .typo-feature {
        color: ${theme.colors.alpha.trueWhite[100]};
      }

      .typo-subheading {
        color: ${theme.colors.alpha.trueWhite[70]};
      }
`
);

const BoxLayoutsImage = styled(Box)(
  () => `
    background-size: cover;
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    opacity: .5;
`
);

const BoxLayoutsContent = styled(Container)(
  ({ theme }) => `
      z-index: 5;
      position: relative;
      color: ${theme.colors.alpha.trueWhite[100]};
`
);



const LayoutImgButton = styled(Link)(
  ({ theme }) => `
    overflow: hidden;
    border-radius: ${theme.general.borderRadiusXl};
    display: block;
    position: relative;
    box-shadow: 0 0rem 14rem 0 rgb(0 0 0 / 20%), 0 0.8rem 2.3rem rgb(0 0 0 / 3%), 0 0.2rem 0.7rem rgb(0 0 0 / 15%);

    .MuiTypography-root {
      position: absolute;
      right: ${theme.spacing(3)};
      bottom: ${theme.spacing(3)};
      color: ${theme.colors.alpha.trueWhite[100]};;
      background: rgba(0,0,0,.8);
      padding: ${theme.spacing(2, 4.5)};
      border-radius: ${theme.general.borderRadiusXl};
      z-index: 5;
    }

    img {
      width: 100%;
      height: auto;
      display: block;
      opacity: 1;
      transition: opacity .2s;
    }

    &:hover {
      img {
        opacity: .8;
      }
    }
`
);

const icons = {
  Auth0: '/static/images/logo/auth0.svg',
  FirebaseAuth: '/static/images/logo/firebase.svg',
  JWT: '/static/images/logo/jwt.svg',
  Amplify: '/static/images/logo/amplify.svg'
};

function Highlights() {
  const { t }: { t: any } = useTranslation();

  const [currentTab, setCurrentTab] = useUrlTab('performance');

  const tabs = [
    { value: 'performance', label: t('Performance') },
    { value: 'auth_services', label: t('Auth Services') },
    { value: 'rtl_languages', label: t('RTL & Languages') }
  ];

  const handleTabsChange = (_event: ChangeEvent<{}>, value: string): void => {
    setCurrentTab(value);
  };

  return (
    <BoxHighlights>
      <BoxLayouts>
        <BoxLayoutsImage
          sx={{
            backgroundImage: 'url("/static/images/placeholders/covers/7.jpg")'
          }}
        />
        <BoxLayoutsContent maxWidth="lg">
          <Grid
            spacing={6}
            container
            sx={{
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <TypographyFeature
                className="typo-feature"
                sx={{
                  mt: { lg: 10 }
                }}
              >
                7
              </TypographyFeature>
              <TypographyHeading
                className="typo-heading"
                sx={{
                  mb: 1
                }}
                variant="h3"
              >
                Layout Blueprints
              </TypographyHeading>
              <TypographySubHeading
                className="typo-subheading"
                sx={{ fontWeight: 'normal', lineHeight: 1.5 }}
                variant="h4"
                color="text.secondary"
              >
                {t(
                  "Open a layout blueprint in the live preview."
                )}
              </TypographySubHeading>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <LayoutImgButton
                target="_blank"
                rel="noopener"
                href="/blueprints/accent-header/dashboards/reports"
              >
                <Typography variant="h4">{t('Accent Header')}</Typography>
                <img
                  src="/static/images/overview/accent_header.png"
                  alt="Accent Header"
                />
              </LayoutImgButton>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <LayoutImgButton
                target="_blank"
                rel="noopener"
                href="/dashboards/reports"
              >
                <Typography variant="h4">{t('Extended Sidebar')}</Typography>
                <img
                  src="/static/images/overview/extended_sidebar.png"
                  alt="Extended Sidebar"
                />
              </LayoutImgButton>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <LayoutImgButton
                target="_blank"
                rel="noopener"
                href="/blueprints/accent-sidebar/dashboards/reports"
              >
                <Typography variant="h4">{t('Accent Sidebar')}</Typography>
                <img
                  src="/static/images/overview/accent_sidebar.png"
                  alt="Accent Sidebar"
                />
              </LayoutImgButton>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <LayoutImgButton
                target="_blank"
                rel="noopener"
                href="/blueprints/boxed-sidebar/dashboards/reports"
              >
                <Typography variant="h4">{t('Boxed Sidebar')}</Typography>
                <img
                  src="/static/images/overview/boxed_sidebar.png"
                  alt="Boxed Sidebar"
                />
              </LayoutImgButton>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <LayoutImgButton
                target="_blank"
                rel="noopener"
                href="/blueprints/collapsed-sidebar/dashboards/reports"
              >
                <Typography variant="h4">{t('Collapsed Sidebar')}</Typography>
                <img
                  src="/static/images/overview/collapsed_sidebar.png"
                  alt="Collapsed Sidebar"
                />
              </LayoutImgButton>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <LayoutImgButton
                target="_blank"
                rel="noopener"
                href="/blueprints/top-navigation/dashboards/reports"
              >
                <Typography variant="h4">{t('Top Navigation')}</Typography>
                <img
                  src="/static/images/overview/top_navigation.png"
                  alt="Top Navigation"
                />
              </LayoutImgButton>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <LayoutImgButton
                target="_blank"
                rel="noopener"
                href="/blueprints/bottom-navigation/dashboards/reports"
              >
                <Typography variant="h4">{t('Bottom Navigation')}</Typography>
                <img
                  src="/static/images/overview/bottom_navigation.png"
                  alt="Bottom Navigation"
                />
              </LayoutImgButton>
            </Grid>
          </Grid>
        </BoxLayoutsContent>
      </BoxLayouts>
      <Container
        maxWidth="lg"
        sx={{
          py: { xs: 8, md: 10 }
        }}
      >
        <Grid
          spacing={0}
          container
          sx={{
            flexDirection: { xs: 'column-reverse', md: 'row' },
            justifyContent: 'center'
          }}
        >
          <Grid
            size={{
              xs: 12,
              md: 6
            }}
          >
            <Box
              sx={{
                top: { xs: -50, md: 0 },
                left: { xs: -150, md: -45 },
                minHeight: { xs: 530, md: 1130 },
                transform: { xs: 'scale(.5)', md: 'none' },
                position: 'relative'
              }}
            >
              <Button
                size="large"
                component={Link}
                href="/blocks/charts-large"
                variant="contained"
                sx={{
                  position: 'absolute',
                  display: { xs: 'none', lg: 'block' },
                  right: { xs: 0, md: -80, lg: 50 },
                  bottom: 150
                }}
              >
                View more components
              </Button>
              <Box
                sx={{
                  position: 'absolute',
                  width: 500,
                  top: -50,
                  left: -30,
                  transform:
                    'translate(0px, 120px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <ResourcesAlarm />
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  width: 300,
                  top: -180,
                  left: 210,
                  transform:
                    'translate(0px, 120px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <ActiveReferrals />
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  width: 330,
                  top: 635,
                  left: 970,
                  transform:
                    'translate(0px, 20px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <UnresolvedTickets />
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  width: 280,
                  top: 350,
                  left: -65,
                  transform:
                    'translate(0px, 20px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <Transfers />
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  width: 420,
                  top: 290,
                  left: 116,
                  transform:
                    'translate(0px, 20px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <Thermostat />
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  width: 500,
                  top: 210,
                  left: 930,
                  transform:
                    'translate(0px, 20px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <RecentTransactions />
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  width: 400,
                  top: 480,
                  left: 700,
                  transform:
                    'translate(0px, 20px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <AppointmentsAlt />
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  width: 400,
                  top: 545,
                  left: 515,
                  transform:
                    'translate(0px, 20px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <MonthlyGoalsTarget />
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  width: 330,
                  top: 213,
                  left: 477,
                  transform:
                    'translate(0px, 20px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <AccountSecurity />
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  width: 330,
                  top: 400,
                  left: -315,
                  transform:
                    'translate(0px, 20px) perspective(5200px) rotate(90deg) rotateY(-45deg) rotateZ(-45deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <Performance />
                </Box>
              </Box>
            </Box>
          </Grid>
          <Grid
            size={{
              xs: 12,
              md: 6
            }}
          >
            <Box>
              <TypographyFeature>500+</TypographyFeature>
              <TypographyHeading
                sx={{
                  mb: 1
                }}
                variant="h3"
              >
                {t('Multi-Purpose Components')}
              </TypographyHeading>
              <TypographySubHeading
                sx={{ fontWeight: 'normal', lineHeight: 1.5, pr: 8 }}
                variant="h4"
                color="text.secondary"
              >
                {t(
                  'Dashboards, applications and management pages for common product niches.'
                )}
              </TypographySubHeading>
            </Box>
          </Grid>
        </Grid>
        <Grid
          spacing={6}
          sx={{
            mt: 4,
            justifyContent: { lg: 'center' }
          }}
          container
        >
          <Grid
            size={{
              md: 4
            }}
          >
            <Box>
              <TypographyFeature>17</TypographyFeature>
              <TypographyHeading
                sx={{
                  mb: 1
                }}
                variant="h3"
              >
                {t('Dashboard Pages')}
              </TypographyHeading>
              <TypographySubHeading
                sx={{
                  fontWeight: 'normal',
                  maxWidth: 500,
                  lineHeight: 1.5,
                  mb: 3
                }}
                variant="h4"
                color="text.secondary"
              >
                {t(
                  'Tokyo comes integrated with 13 dashboards split across multiple popular product niches'
                )}
                :
              </TypographySubHeading>
              <Grid container spacing={2}>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/reports"
                    variant="outlined"
                  >
                    {t('Reports')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/expenses"
                    variant="outlined"
                  >
                    {t('Expenses')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/products"
                    variant="outlined"
                  >
                    {t('Products')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/statistics"
                    variant="outlined"
                  >
                    {t('Statistics')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/automation"
                    variant="outlined"
                  >
                    {t('Automation')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/analytics"
                    variant="outlined"
                  >
                    {t('Analytics')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/banking"
                    variant="outlined"
                  >
                    {t('Banking')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/commerce"
                    variant="outlined"
                  >
                    {t('Commerce')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/crypto"
                    variant="outlined"
                  >
                    {t('Crypto')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/finance"
                    variant="outlined"
                  >
                    {t('Finance')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/fitness"
                    variant="outlined"
                  >
                    {t('Fitness')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/healthcare/doctor"
                    variant="outlined"
                  >
                    {t('Doctor')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/healthcare/hospital"
                    variant="outlined"
                  >
                    {t('Hospital')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/helpdesk"
                    variant="outlined"
                  >
                    {t('Helpdesk')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/learning"
                    variant="outlined"
                  >
                    {t('Learning')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/monitoring"
                    variant="outlined"
                  >
                    {t('Monitoring')}
                  </Button>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6
                  }}
                >
                  <Button
                    fullWidth
                    target="_blank"
                    rel="noopener"
                    startIcon={<LaunchTwoToneIcon />}
                    component={Link}
                    href="/dashboards/tasks"
                    variant="outlined"
                  >
                    {t('Tasks')}
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
          <Grid
            size={{
              md: 8
            }}
          >
            <Box
              sx={{
                position: 'relative'
              }}
            >
              <TypographyFeature>6</TypographyFeature>
              <TypographyHeading
                sx={{
                  mb: 1
                }}
                variant="h3"
              >
                {t('Applications')}
              </TypographyHeading>
              <TypographySubHeading
                sx={{
                  fontWeight: 'normal',
                  maxWidth: 500,
                  lineHeight: 1.5,
                  pr: 8
                }}
                variant="h4"
                color="text.secondary"
              >
                {t(
                  'Standalone apps included in the template.'
                )}
              </TypographySubHeading>
              <Typography
                variant="subtitle1"
                sx={{
                  py: 2
                }}
                component="p"
              >
                <Text color="warning">
                  <b>
                    {t(
                      ''
                    )}
                  </b>
                </Text>
              </Typography>
              <Grid container spacing={4}>
                <Grid
                  size={{
                    xs: 12,
                    lg: 6
                  }}
                >
                  <Card
                    sx={{
                      mt: 2
                    }}
                  >
                    <List disablePadding>
                      <ListItem
                        sx={{
                          py: 2
                        }}
                      >
                        <ListItemAvatar>
                          <AvatarWrapperSuccess>
                            <CheckTwoToneIcon />
                          </AvatarWrapperSuccess>
                        </ListItemAvatar>
                        <ListItemText
                          primary={t('Jobs Platform')}
                          secondary={t('job listings')}
                          slotProps={{
                            primary: {
                              variant: 'h4',
                              color: 'textPrimary',
                              gutterBottom: true
                            },

                            secondary: {
                              variant: 'subtitle2',
                              noWrap: true
                            }
                          }}
                        />
                        <Button
                          size="small"
                          target="_blank"
                          rel="noopener"
                          startIcon={<LaunchTwoToneIcon />}
                          component={Link}
                          href="/applications/jobs-platform"
                        >
                          {t('View')}
                        </Button>
                      </ListItem>
                      <Divider />
                      <ListItem
                        sx={{
                          py: 2
                        }}
                      >
                        <ListItemAvatar>
                          <AvatarWrapperSuccess>
                            <CheckTwoToneIcon />
                          </AvatarWrapperSuccess>
                        </ListItemAvatar>
                        <ListItemText
                          primary={t('Projects Board')}
                          secondary={t(
                            'editable tasks with drag and drop'
                          )}
                          slotProps={{
                            primary: {
                              variant: 'h4',
                              color: 'textPrimary',
                              gutterBottom: true
                            },

                            secondary: {
                              variant: 'subtitle2',
                              noWrap: true
                            }
                          }}
                        />
                        <Button
                          size="small"
                          target="_blank"
                          rel="noopener"
                          startIcon={<LaunchTwoToneIcon />}
                          component={Link}
                          href="/applications/projects-board"
                        >
                          {t('View')}
                        </Button>
                      </ListItem>
                      <Divider />
                      <ListItem
                        sx={{
                          py: 2
                        }}
                      >
                        <ListItemAvatar>
                          <AvatarWrapperSuccess>
                            <CheckTwoToneIcon />
                          </AvatarWrapperSuccess>
                        </ListItemAvatar>
                        <ListItemText
                          primary={t('Mailbox')}
                          secondary={t('tags and filtering')}
                          slotProps={{
                            primary: {
                              variant: 'h4',
                              color: 'textPrimary',
                              gutterBottom: true
                            },

                            secondary: {
                              variant: 'subtitle2',
                              noWrap: true
                            }
                          }}
                        />
                        <Button
                          size="small"
                          target="_blank"
                          rel="noopener"
                          startIcon={<LaunchTwoToneIcon />}
                          component={Link}
                          href="/applications/mailbox"
                        >
                          {t('View')}
                        </Button>
                      </ListItem>
                    </List>
                  </Card>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    lg: 6
                  }}
                >
                  <Card
                    sx={{
                      mt: 2
                    }}
                  >
                    <List disablePadding>
                      <ListItem
                        sx={{
                          py: 2
                        }}
                      >
                        <ListItemAvatar>
                          <AvatarWrapperSuccess>
                            <CheckTwoToneIcon />
                          </AvatarWrapperSuccess>
                        </ListItemAvatar>
                        <ListItemText
                          primary={t('File Manager')}
                          secondary={t('file details drawer')}
                          slotProps={{
                            primary: {
                              variant: 'h4',
                              color: 'textPrimary',
                              gutterBottom: true
                            },

                            secondary: {
                              variant: 'subtitle2',
                              noWrap: true
                            }
                          }}
                        />
                        <Button
                          size="small"
                          target="_blank"
                          rel="noopener"
                          startIcon={<LaunchTwoToneIcon />}
                          component={Link}
                          href="/applications/file-manager"
                        >
                          {t('View')}
                        </Button>
                      </ListItem>
                      <Divider />
                      <ListItem
                        sx={{
                          py: 2
                        }}
                      >
                        <ListItemAvatar>
                          <AvatarWrapperSuccess>
                            <CheckTwoToneIcon />
                          </AvatarWrapperSuccess>
                        </ListItemAvatar>
                        <ListItemText
                          primary={t('Messenger')}
                          secondary={t('chat interface')}
                          slotProps={{
                            primary: {
                              variant: 'h4',
                              color: 'textPrimary',
                              gutterBottom: true
                            },

                            secondary: {
                              variant: 'subtitle2',
                              noWrap: true
                            }
                          }}
                        />
                        <Button
                          size="small"
                          target="_blank"
                          rel="noopener"
                          startIcon={<LaunchTwoToneIcon />}
                          component={Link}
                          href="/applications/messenger"
                        >
                          {t('View')}
                        </Button>
                      </ListItem>
                      <Divider />
                      <ListItem
                        sx={{
                          py: 2
                        }}
                      >
                        <ListItemAvatar>
                          <AvatarWrapperSuccess>
                            <CheckTwoToneIcon />
                          </AvatarWrapperSuccess>
                        </ListItemAvatar>
                        <ListItemText
                          primary={t('Calendar')}
                          secondary={t('calendar view')}
                          slotProps={{
                            primary: {
                              variant: 'h4',
                              color: 'textPrimary',
                              gutterBottom: true
                            },

                            secondary: {
                              variant: 'subtitle2',
                              noWrap: true
                            }
                          }}
                        />
                        <Button
                          size="small"
                          target="_blank"
                          rel="noopener"
                          startIcon={<LaunchTwoToneIcon />}
                          component={Link}
                          href="/applications/calendar"
                        >
                          {t('View')}
                        </Button>
                      </ListItem>
                    </List>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
        <Grid
          container
          sx={{
            flexDirection: { xs: 'column-reverse', md: 'row' },
            mt: 12,
            mb: 12
          }}
          spacing={4}
        >
          <Grid
            size={{
              md: 6,
              lg: 7
            }}
          >
            <Box
              sx={{
                transform: { xs: 'scale(.9)', md: 'scale(.85)', lg: 'none' },
                left: { xs: '50px', md: '-180px', lg: '-45px' },
                minHeight: 600,
                position: 'relative'
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: -150,
                  left: -50,
                  transform:
                    'translate(0px, 120px) perspective(5200px) rotate(87deg) rotateY(330deg) rotateZ(285deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <Card
                    sx={{
                      padding: '15px',
                      background: '#f2f5f9'
                    }}
                  >
                    <img
                      src="/static/images/overview/management_screen_1.png"
                      alt="Management Section 1"
                    />
                  </Card>
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  top: 30,
                  left: 180,
                  transform:
                    'translate(0px, 120px) perspective(5200px) rotate(87deg) rotateY(330deg) rotateZ(285deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <Card
                    sx={{
                      padding: '15px',
                      background: '#f2f5f9'
                    }}
                  >
                    <img
                      src="/static/images/overview/management_screen_3.png"
                      alt="Management Section 3"
                    />
                  </Card>
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  top: 120,
                  left: -60,
                  transform:
                    'translate(0px, 120px) perspective(5200px) rotate(87deg) rotateY(330deg) rotateZ(285deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <Box
                  sx={{
                  }}
                >
                  <Card
                    sx={{
                      padding: '15px',
                      background: '#f2f5f9'
                    }}
                  >
                    <img
                      src="/static/images/overview/management_screen_2.png"
                      alt="Management Section 2"
                    />
                  </Card>
                </Box>
              </Box>
            </Box>
          </Grid>
          <Grid
            size={{
              md: 6,
              lg: 5
            }}
          >
            <TypographyFeature>7</TypographyFeature>
            <TypographyHeading
              sx={{
                mb: 1
              }}
              variant="h3"
            >
              Pre-Built <br />
              Management Sections
            </TypographyHeading>
            <TypographySubHeading
              sx={{
                fontWeight: 'normal',
                maxWidth: 500,
                lineHeight: 1.5,
                pr: 8,
                mb: 4
              }}
              variant="h4"
              color="text.secondary"
            >
              {t(
                'Integrated forms with validation, API calls examples, working filters and search functionality!'
              )}
            </TypographySubHeading>
            <Grid container spacing={2}>
              <Grid
                size={{
                  xs: 12,
                  sm: 6
                }}
              >
                <Button
                  fullWidth
                  target="_blank"
                  rel="noopener"
                  startIcon={<LaunchTwoToneIcon />}
                  component={Link}
                  href="/management/users"
                  variant="outlined"
                >
                  {t('Users')}
                </Button>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6
                }}
              >
                <Button
                  fullWidth
                  target="_blank"
                  rel="noopener"
                  startIcon={<LaunchTwoToneIcon />}
                  component={Link}
                  href="/management/users/single/1"
                  variant="outlined"
                >
                  {t('Profile')}
                </Button>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6
                }}
              >
                <Button
                  fullWidth
                  target="_blank"
                  rel="noopener"
                  startIcon={<LaunchTwoToneIcon />}
                  component={Link}
                  href="/management/projects"
                  variant="outlined"
                >
                  {t('Projects')}
                </Button>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6
                }}
              >
                <Button
                  fullWidth
                  target="_blank"
                  rel="noopener"
                  startIcon={<LaunchTwoToneIcon />}
                  component={Link}
                  href="/management/commerce/products/single/1"
                  variant="outlined"
                >
                  {t('View Product')}
                </Button>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6
                }}
              >
                <Button
                  fullWidth
                  target="_blank"
                  rel="noopener"
                  startIcon={<LaunchTwoToneIcon />}
                  component={Link}
                  href="/management/commerce/products/create"
                  variant="outlined"
                >
                  {t('Create Product')}
                </Button>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6
                }}
              >
                <Button
                  fullWidth
                  target="_blank"
                  rel="noopener"
                  startIcon={<LaunchTwoToneIcon />}
                  component={Link}
                  href="/management/commerce/shop"
                  variant="outlined"
                >
                  {t('Shop')}
                </Button>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6
                }}
              >
                <Button
                  fullWidth
                  target="_blank"
                  rel="noopener"
                  startIcon={<LaunchTwoToneIcon />}
                  component={Link}
                  href="/management/invoices"
                  variant="outlined"
                >
                  {t('Invoices')}
                </Button>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6
                }}
              >
                <Button
                  fullWidth
                  target="_blank"
                  rel="noopener"
                  startIcon={<LaunchTwoToneIcon />}
                  component={Link}
                  href="/management/invoices/single/1"
                  variant="outlined"
                >
                  {t('Single Invoice')}
                </Button>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <TypographyH1Primary
          id="key-features"
          sx={{ textAlign: 'center', mt: 8, mb: 2 }}
          variant="h1"
        >
          {t('Key Features')}
        </TypographyH1Primary>
        <Container maxWidth="sm">
          <TypographyH2
            sx={{
              textAlign: 'center',
              fontWeight: 'normal',
              pb: 4,
              lineHeight: 1.5
            }}
            variant="h4"
            color="text.secondary"
          >
            {t(
              ''
            )}
          </TypographyH2>
        </Container>

        <TabsContainerWrapper>
          <Tabs
            onChange={handleTabsChange}
            value={currentTab}
            variant="scrollable"
            textColor="primary"
            indicatorColor="primary"
          >
            {tabs.map((tab) => (
              <Tab key={tab.value} label={tab.label} value={tab.value} />
            ))}
          </Tabs>
        </TabsContainerWrapper>
        {currentTab === 'performance' && (
          <Grid
            sx={{
              mt: 8
            }}
            container
            spacing={4}
          >
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <Typography sx={{ mb: 1 }} variant="h2">
                {t('Performance')}.
              </Typography>
              <Typography variant="subtitle2">
                {t(
                  "Built with MUI (Material-UI) components."
                )}
                .
              </Typography>
              <List
                disablePadding
                sx={{
                  mt: 2
                }}
              >
                <ListItem>
                  <AvatarSuccess
                    sx={{
                      mr: 2
                    }}
                  >
                    <CheckTwoToneIcon />
                  </AvatarSuccess>
                  <ListItemText
                    primary={t(
                      'Responsive layout across screen sizes.'
                    )}
                  />
                </ListItem>
                <ListItem>
                  <AvatarSuccess
                    sx={{
                      mr: 2
                    }}
                  >
                    <CheckTwoToneIcon />
                  </AvatarSuccess>
                  <ListItemText
                    primary={t(
                      'Accessible MUI components.'
                    )}
                  />
                </ListItem>
                <ListItem>
                  <AvatarSuccess
                    sx={{
                      mr: 2
                    }}
                  >
                    <CheckTwoToneIcon />
                  </AvatarSuccess>
                  <ListItemText
                    primary={t(
                      'Light and dark color schemes.'
                    )}
                  />
                </ListItem>
                <ListItem>
                  <AvatarSuccess
                    sx={{
                      mr: 2
                    }}
                  >
                    <CheckTwoToneIcon />
                  </AvatarSuccess>
                  <ListItemText
                    primary={t(
                      'RTL layout and translations.'
                    )}
                  />
                </ListItem>
              </List>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}
            >
              <BlowWrapper>
                                                <CardImageWrapper>
                  <img
                    src="/static/images/overview/performance.png"
                    alt="Tokyo Performance"
                  />
                </CardImageWrapper>
              </BlowWrapper>
            </Grid>
          </Grid>
        )}
        {currentTab === 'auth_services' && (
          <>
            <Typography
              variant="h2"
              sx={{
                textAlign: 'center',
                mt: 14,
                mb: 2
              }}
            >
              {t('Integrated Auth Services')}
            </Typography>
            <Container
              sx={{
                position: 'relative',
                pb: 4
              }}
              maxWidth="sm"
            >
              <Tooltip arrow placement="top" title="Auth0">
                <CardImg
                  sx={{
                    width: 80,
                    height: 80,
                    top: -110,
                    left: -30
                  }}
                >
                  <img width={40} alt="Auth0" src={icons['Auth0']} />
                </CardImg>
              </Tooltip>
              <Tooltip arrow placement="top" title="Firebase">
                <CardImg
                  sx={{
                    width: 120,
                    height: 120,
                    top: -40,
                    left: -190
                  }}
                >
                  <img width={50} alt="Firebase" src={icons['FirebaseAuth']} />
                </CardImg>
              </Tooltip>
              <Tooltip arrow placement="top" title="JSON Web Token">
                <CardImg
                  sx={{
                    width: 130,
                    height: 130,
                    top: -50,
                    right: -160
                  }}
                >
                  <img width={80} alt="JSON Web Token" src={icons['JWT']} />
                </CardImg>
              </Tooltip>
              <Tooltip arrow placement="top" title="AWS Amplify">
                <CardImg
                  sx={{
                    width: 90,
                    height: 90,
                    top: -120,
                    right: 20
                  }}
                >
                  <img width={50} alt="Amplify" src={icons['Amplify']} />
                </CardImg>
              </Tooltip>
              <TypographyH2
                sx={{
                  textAlign: 'center',
                  fontWeight: 'normal',
                  pb: 4,
                  lineHeight: 1.5
                }}
                variant="h4"
                color="text.secondary"
              >
                {t(
                  'Choose an auth provider for your app.'
                )}
                .
              </TypographyH2>
            </Container>

            <Grid
              container
              sx={{
                textAlign: 'center'
              }}
              spacing={4}
            >
              <Grid
                size={{
                  xs: 12,
                  md: 4
                }}
              >
                <AvatarSuccess
                  sx={{
                    mx: 'auto',
                    width: 50,
                    height: 50
                  }}
                >
                  <CheckTwoToneIcon />
                </AvatarSuccess>
                <Typography
                  variant="h3"
                  sx={{
                    py: 2
                  }}
                >
                  {t('Multiple Auth Methods')}
                </Typography>
                <Typography variant="subtitle2">
                  {t(
                    'Firebase, AWS Amplify, JWT Tokens and Auth0 are available in this release'
                  )}
                </Typography>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  md: 4
                }}
              >
                <AvatarSuccess
                  sx={{
                    mx: 'auto',
                    width: 50,
                    height: 50
                  }}
                >
                  <CheckTwoToneIcon />
                </AvatarSuccess>
                <Typography
                  variant="h3"
                  sx={{
                    py: 2
                  }}
                >
                  {t('Status Pages')}
                </Typography>
                <Typography variant="subtitle2">
                  {t(
                    'Multiple status pages included 500, 404 Error Pages, Coming Soon, Maintenance'
                  )}
                </Typography>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  md: 4
                }}
              >
                <AvatarSuccess
                  sx={{
                    mx: 'auto',
                    width: 50,
                    height: 50
                  }}
                >
                  <CheckTwoToneIcon />
                </AvatarSuccess>
                <Typography
                  variant="h3"
                  sx={{
                    py: 2
                  }}
                >
                  {t('Auth Pages')}
                </Typography>
                <Typography variant="subtitle2">
                  {t(
                    'Login/Register Pages, Wizards, Recover Password with confirmation'
                  )}
                </Typography>
              </Grid>
            </Grid>
          </>
        )}
        {currentTab === 'rtl_languages' && (
          <BoxRtl
            sx={{
              pt: 10
            }}
          >
            <Container maxWidth="lg">
              <Grid container spacing={8}>
                <Grid
                  sx={{
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  size={{
                    xs: 12,
                    md: 5
                  }}
                >
                  <Box>
                    <TypographyH1Primary variant="h1">
                      {t('Right-To-Left Layouts & Translation-Ready')}
                    </TypographyH1Primary>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        py: 2
                      }}
                    >
                      {t(
                        "Follow our documentation files to find out how to switch to a RTL layout. "
                      )}
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{
                        my: 2
                      }}
                    >
                      {t('Languages already integrated')}:
                    </Typography>
                    <Box
                      sx={{
                        svg: {
                          width: 44,
                          mr: 1
                        }
                      }}
                    >
                      <US title="USA" />
                      <DE title="Germany" />
                      <ES title="Spain" />
                      <FR title="France" />
                      <CN title="China" />
                      <AE title="United Arab Emirates" />
                    </Box>
                    <Typography
                      sx={{
                        pt: 1
                      }}
                      variant="subtitle1"
                    >
                      {t(
                        'You can add and define translations for any language required. '
                      )}
                    </Typography>
                  </Box>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    md: 7
                  }}
                >
                  <ScreenshotWrapper>
                    <Screenshot
                      src="/static/images/overview/rtl-preview.jpg"
                      alt="RTL Preview"
                    />
                  </ScreenshotWrapper>
                </Grid>
              </Grid>
            </Container>
          </BoxRtl>
        )}
      </Container>

      <Container
        sx={{
          pt: { xs: 6, md: 12 },
          pb: { xs: 5, md: 15 }
        }}
        maxWidth="md"
      >
        <TypographyH1Primary sx={{ textAlign: 'center', mb: 2 }} variant="h1">
          {t('Design Source Files')}
        </TypographyH1Primary>
        <Container
          sx={{
            mb: 6,
            textAlign: 'center'
          }}
          maxWidth="sm"
        >
          <TypographyH2
            sx={{
              textAlign: 'center',
              fontWeight: 'normal',
              pb: 4,
              lineHeight: 1.5
            }}
            variant="h4"
            color="text.secondary"
          >
            {t(
              'Starter kits and design files are included.'
            )}
          </TypographyH2>
          <TypographyH2
            sx={{
              textAlign: 'center',
              fontWeight: 'normal',
              pb: 4,
              lineHeight: 1.5
            }}
            variant="h4"
            color="text.secondary"
          >
            <Text color="error">
              {t('Only available with certain pricing plans!')}
            </Text>
          </TypographyH2>

          <Button
            component="a"
            target="_blank"
            size="large"
            href="https://www.figma.com/file/XVw1wWOvmpn3UljELShZi3/Tokyo-Admin-Dashboard"
            rel="noopener"
            variant="outlined"
          >
            {t('View Figma Preview')}
          </Button>
        </Container>
        <Grid container spacing={4}>
          <Grid
            size={{
              xs: 12,
              md: 6
            }}
          >
            <Card
              sx={{
                overflow: 'visible'
              }}
            >
              <AvatarSuccess
                sx={{
                  width: 60,
                  height: 60,
                  mx: 'auto',
                  position: 'relative',
                  top: -28
                }}
              >
                <CheckTwoToneIcon />
              </AvatarSuccess>
              <Box
                sx={{
                  px: 4,
                  pb: 4,
                  display: { xs: 'block', md: 'flex' },
                  alignItems: 'flex-start'
                }}
              >
                <img
                  src="/static/images/overview/figma.svg"
                  style={{ width: 60 }}
                  alt="Figma Design Files"
                />
                <Box
                  sx={{
                    pl: { xs: 0, md: 3 }
                  }}
                >
                  <Typography variant="h3">
                    Figma {t('Design Files')}
                  </Typography>
                  <Typography
                    sx={{
                      pt: 1
                    }}
                    variant="subtitle2"
                  >
                    {t(
                      'Complete with reusable components, all pages and sections are available in the Figma ecosystem.'
                    )}
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>
          <Grid
            size={{
              xs: 12,
              md: 6
            }}
          >
            <Card
              sx={{
                mt: { xs: 5, md: 0 },
                overflow: 'visible'
              }}
            >
              <AvatarSuccess
                sx={{
                  width: 60,
                  height: 60,
                  mx: 'auto',
                  position: 'relative',
                  top: -28
                }}
              >
                <CheckTwoToneIcon />
              </AvatarSuccess>
              <Box
                sx={{
                  px: 4,
                  pb: 4,
                  display: { xs: 'block', md: 'flex' },
                  alignItems: 'flex-start'
                }}
              >
                <img
                  src="/static/images/overview/sketch.svg"
                  style={{ width: 60 }}
                  alt="Sketch Design Files"
                />
                <Box
                  sx={{
                    pl: { xs: 0, md: 3 }
                  }}
                >
                  <Typography variant="h3">
                    Sketch {t('Design Files')}
                  </Typography>
                  <Typography
                    sx={{
                      pt: 1
                    }}
                    variant="subtitle2"
                  >
                    {t(
                      'Besid Figma files, Tokyo also has included Sketch design files for certain pricing plans.'
                    )}
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </BoxHighlights>
  );
}

export default Highlights;
