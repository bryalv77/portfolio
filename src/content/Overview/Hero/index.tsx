import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  styled
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import Link from 'src/components/Link';

const TypographyH1 = styled(Typography)(
  ({ theme }) => `
    font-size: ${theme.typography.pxToRem(50)};
`
);

const TypographyH2 = styled(Typography)(
  ({ theme }) => `
    font-size: ${theme.typography.pxToRem(17)};
`
);

const ImgWrapper = styled(Box)(
  ({ theme }) => `
    position: relative;
    z-index: 5;
    width: 100%;
    overflow: hidden;
    border-radius: ${theme.general.borderRadiusLg};
    box-shadow: 0 0rem 14rem 0 rgb(255 255 255 / 20%), 0 0.8rem 2.3rem rgb(111 130 156 / 3%), 0 0.2rem 0.7rem rgb(17 29 57 / 15%);

    img {
      display: block;
      width: 100%;
    }
  `
);

const BoxAccent = styled(Box)(
  ({ theme }) => `
    border-radius: ${theme.general.borderRadiusLg};
    background: ${theme.palette.background.default};
    width: 100%;
    height: 100%;
    position: absolute;
    left: -40px;
    bottom: -40px;
    display: block;
    z-index: 4;
  `
);

const BoxContent = styled(Box)(
  () => `
  width: 150%;
  position: relative;
`
);


const ListItemWrapper = styled(Box)(
  () => `
    display: flex;
    align-items: center;
`
);

const MuiAvatar = styled(Box)(
  ({ theme }) => `
    width: ${theme.spacing(8)};
    height: ${theme.spacing(8)};
    border-radius: ${theme.general.borderRadius};
    background-color: #e5f7ff;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: ${theme.spacing(2)};

    img {
      width: 60%;
      height: 60%;
      display: block;
    }
`
);

const TsAvatar = styled(Box)(
  ({ theme }) => `
    width: ${theme.spacing(8)};
    height: ${theme.spacing(8)};
    border-radius: ${theme.general.borderRadius};
    background-color: #dfebf6;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: ${theme.spacing(2)};

    img {
      width: 60%;
      height: 60%;
      display: block;
    }
`
);

const NextJsAvatar = styled(Box)(
  ({ theme }) => `
    width: ${theme.spacing(8)};
    height: ${theme.spacing(8)};
    border-radius: ${theme.general.borderRadius};
    background-color: ${
      theme.palette.mode === 'dark'
        ? theme.colors.alpha.trueWhite[50]
        : theme.colors.alpha.black[10]
    };
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: ${theme.spacing(2)};

    img {
      width: 60%;
      height: 60%;
      display: block;
    }
`
);

function Hero() {
  const { t }: { t: any } = useTranslation();

  return (
    <Container maxWidth="lg">
      <Grid
        spacing={{ xs: 6, md: 10 }}
        container
        sx={{
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Grid
          size={{
            md: 6
          }}
          sx={{
            pr: { xs: 0, md: 3 }
          }}
        >
          <TypographyH1
            sx={{
              mb: 2
            }}
            variant="h1"
          >
            {t('Tokyo Next.js Typescript Admin Dashboard')}
          </TypographyH1>
          <TypographyH2
            sx={{ fontWeight: 'normal', lineHeight: 1.5, pb: 4 }}
            variant="h4"
            color="text.secondary"
          >
            {t(
              'React admin dashboard built with Next.js, MUI and TypeScript.'
            )}
          </TypographyH2>
          <Button
            component={Link}
            href="/dashboards/reports"
            size="large"
            variant="contained"
          >
            {t('Browse Live Preview')}
          </Button>
          <Button
            sx={{
              ml: 2
            }}
            component="a"
            href="#key-features"
            size="large"
            variant="text"
          >
            {t('Key Features')}
          </Button>
          <ListItemWrapper sx={{ mt: 5, mb: 2 }}>
            <NextJsAvatar>
              <img src="/static/images/logo/next-js.svg" alt="NextJS" />
            </NextJsAvatar>
            <Typography variant="h6">
              <b>Next.js</b>
              
            </Typography>
          </ListItemWrapper>
          <ListItemWrapper
            sx={{
              mt: 5,
              mb: 2
            }}
          >
            <MuiAvatar>
              <img
                src="/static/images/logo/material-ui.svg"
                alt="MUI (Material-UI)"
              />
            </MuiAvatar>
            <Typography variant="h6">
              <b>MUI (Material-UI)</b>
              
            </Typography>
          </ListItemWrapper>
          <ListItemWrapper>
            <TsAvatar>
              <img src="/static/images/logo/typescript.svg" alt="Typescript" />
            </TsAvatar>
            <Typography variant="h6">
              <b>TypeScript</b>
              
            </Typography>
          </ListItemWrapper>
        </Grid>
        <Grid
          size={{
            md: 6
          }}
        >
          <BoxContent>
            <Link href="/dashboards/reports">
              <ImgWrapper>
                <img
                  alt="Tokyo"
                  src="/static/images/overview/hero-screenshot.png"
                />
              </ImgWrapper>
            </Link>
            <BoxAccent
              sx={{
                display: { xs: 'none', md: 'block' }
              }}
            />
          </BoxContent>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Hero;
