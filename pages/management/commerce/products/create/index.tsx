import { useState } from 'react';
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from 'src/components/Authenticated';

import Head from 'next/head';
import PageHeader from 'src/content/Management/Commerce/create/PageHeader';
import { Box, Drawer, Grid, useTheme, IconButton, styled } from '@mui/material';
import Scrollbar from 'src/components/Scrollbar';

import Sidebar from 'src/content/Management/Commerce/create/Sidebar';

import AdditionalInfo from 'src/content/Management/Commerce/create/AdditionalInfo';
import GeneralSection from 'src/content/Management/Commerce/create/GeneralSection';
import MenuTwoToneIcon from '@mui/icons-material/MenuTwoTone';

const DrawerWrapper = styled(Drawer)(
  ({ theme }) => `
    width: 400px;
    flex-shrink: 0;
    z-index: 3;

    & > .MuiPaper-root {
        width: 400px;
        height: calc(100% - ${theme.header.height});
        position: absolute;
        top: ${theme.header.height};
        right: 0;
        z-index: 3;
        background: ${theme.colors.alpha.white[10]};
    }
`
);

const DrawerWrapperMobile = styled(Drawer)(
  ({ theme }) => `
    width: 360px;
    flex-shrink: 0;

  & > .MuiPaper-root {
        width: 360px;
        z-index: 3;
        background: ${theme.colors.alpha.white[30]};
  }
`
);

const MainContentWrapper = styled(Box)(
  () => `
  flex-grow: 1;
`
);

const IconButtonToggle = styled(IconButton)(
  ({ theme }) => `
  width: ${theme.spacing(6)};
  height: ${theme.spacing(6)};
`
);

function ManagementProductCreate() {
  const theme = useTheme();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const sidebarContent = (
    <Scrollbar>
      <Sidebar />
    </Scrollbar>
  );

  return (
    <>
      <Head>
        <title>Create Product - Commerce Management</title>
      </Head>
      <Box
        sx={{
          mb: 3,
          display: 'flex'
        }}
      >
        <MainContentWrapper>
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
              <Box
                sx={{
                  mt: 3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <PageHeader />

                <IconButtonToggle
                  sx={{ display: { lg: 'none' }, ml: 2 }}
                  color="primary"
                  onClick={handleDrawerToggle}
                  size="small"
                >
                  <MenuTwoToneIcon />
                </IconButtonToggle>
              </Box>
            </Grid>
            <Grid size={12}>
              <GeneralSection />
            </Grid>
            <Grid size={12}>
              <AdditionalInfo />
            </Grid>
          </Grid>
        </MainContentWrapper>

        <DrawerWrapperMobile
          sx={{ display: { lg: 'none' } }}
          variant="temporary"
          anchor={theme.direction === 'rtl' ? 'left' : 'right'}
          open={mobileOpen}
          onClose={handleDrawerToggle}
        >
          {sidebarContent}
        </DrawerWrapperMobile>

        <DrawerWrapper
          sx={{ display: { xs: 'none', lg: 'block' } }}
          variant="permanent"
          anchor={theme.direction === 'rtl' ? 'left' : 'right'}
          open
        >
          {sidebarContent}
        </DrawerWrapper>
      </Box>
    </>
  );
}

ManagementProductCreate.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default ManagementProductCreate;
