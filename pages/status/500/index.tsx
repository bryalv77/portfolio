import { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Button,
  Grid,
  styled
} from '@mui/material';
import type { ReactElement } from 'react';
import BaseLayout from 'src/layouts/BaseLayout';

import Head from 'next/head';
import RefreshTwoToneIcon from '@mui/icons-material/RefreshTwoTone';
import LoadingButton from '@mui/material/Button';

import { useTranslation } from 'react-i18next';

const GridWrapper = styled(Grid)(
  ({ theme }) => `
    background: ${theme.colors.gradients.black1};
`
);

const MainContent = styled(Box)(
  () => `
    height: 100%;
    display: flex;
    flex: 1;
    overflow: auto;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`
);

const TypographyPrimary = styled(Typography)(
  ({ theme }) => `
      color: ${theme.colors.alpha.white[100]};
`
);

const TypographySecondary = styled(Typography)(
  ({ theme }) => `
      color: ${theme.colors.alpha.white[70]};
`
);

function Status500() {
  const { t }: { t: any } = useTranslation();

  const [pending, setPending] = useState(false);
  function handleClick() {
    setPending(true);
  }

  return (
    <>
      <Head>
        <title>Status - 500</title>
      </Head>
      <MainContent>
        <Grid
          container
          spacing={0}
          sx={{
            alignItems: 'stretch',
            height: '100%'
          }}
        >
          <Grid
            size={{
              xs: 12,
              md: 6
            }}
            sx={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <Container maxWidth="sm">
              <Box
                sx={{
                  textAlign: 'center'
                }}
              >
                <img
                  alt="500"
                  height={260}
                  src="/static/images/status/500.svg"
                />
                <Typography variant="h2" sx={{ my: 2 }}>
                  {t('There was an error, please try again later')}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 'normal',
                    mb: 4
                  }}
                >
                  {t(
                    'The server encountered an internal error and was not able to complete your request'
                  )}
                </Typography>
                <LoadingButton
                  onClick={handleClick}
                  loading={pending}
                  variant="outlined"
                  color="primary"
                  startIcon={<RefreshTwoToneIcon />}
                >
                  {t('Refresh view')}
                </LoadingButton>
                <Button href="/" variant="contained" sx={{ ml: 1 }}>
                  {t('Go back')}
                </Button>
              </Box>
            </Container>
          </Grid>

          <GridWrapper
            size={{ xs: 12, md: 6 }}
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',

              justifyContent: 'center'
            }}
          >
            <Container maxWidth="sm">
              <Box
                sx={{
                  textAlign: 'center'
                }}
              >
                <TypographyPrimary variant="h1" sx={{ my: 2 }}>
                  {t('Tokyo White NextJS Typescript Admin Dashboard')}
                </TypographyPrimary>
                <TypographySecondary
                  variant="h4"
                  sx={{ fontWeight: 'normal', mb: 4 }}
                >
                  {t(
                    'React admin dashboard built with Next.js, MUI and TypeScript..'
                  )}
                </TypographySecondary>
                <Button href="/" size="large" variant="contained">
                  {t('Overview')}
                </Button>
              </Box>
            </Container>
          </GridWrapper>
        </Grid>
      </MainContent>
    </>
  );
}

export default Status500;

Status500.getLayout = function getLayout(page: ReactElement) {
  return <BaseLayout>{page}</BaseLayout>;
};
