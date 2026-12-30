import Head from 'next/head';

import { useState, useEffect, useCallback } from 'react';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from 'src/components/Authenticated';

import Footer from 'src/components/Footer';
import PageHeader from 'src/content/Management/Commerce/shop/PageHeader';
import Sidebar from 'src/content/Management/Commerce/shop/Sidebar';
import Results from 'src/content/Management/Commerce/shop/Results';

import { Box, Grid, IconButton, Drawer, useTheme, styled } from '@mui/material';

import MenuTwoToneIcon from '@mui/icons-material/MenuTwoTone';

import { useRefMounted } from 'src/hooks/useRefMounted';
import type { Product } from 'src/models/product';
import { productsApi } from 'src/mocks/products';

import Scrollbar from 'src/components/Scrollbar';

const sidebarContent = (
  <Scrollbar>
    <Sidebar />
  </Scrollbar>
);

const DrawerWrapperMobile = styled(Drawer)(
  () => `
    width: 340px;
    flex-shrink: 0;

  & > .MuiPaper-root {
        width: 340px;
        z-index: 3;
  }
`
);

const IconButtonToggle = styled(IconButton)(
  ({ theme }) => `
  width: ${theme.spacing(6)};
  height: ${theme.spacing(6)};
`
);

function ManagementProductsShop() {
  const theme = useTheme();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const isMountedRef = useRefMounted();
  const [products, setProducts] = useState<Product[]>([]);

  const getProducts = useCallback(async () => {
    try {
      const response = await productsApi.getProducts();

      if (isMountedRef()) {
        setProducts(response);
      }
    } catch (err) {
      console.error(err);
    }
  }, [isMountedRef]);

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  return (
    <>
      <Head>
        <title>Products Platform - Applications</title>
      </Head>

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
          size={12}
          sx={{
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <IconButtonToggle
            sx={{ display: { md: 'none' }, mr: 1 }}
            color="primary"
            onClick={handleDrawerToggle}
            size="small"
          >
            <MenuTwoToneIcon />
          </IconButtonToggle>

          <Box
            sx={{
              flex: 1,
              mt: 3
            }}
          >
            <PageHeader />
          </Box>
        </Grid>

        <Grid
          sx={{ display: { xs: 'none', md: 'block' } }}
          size={{
            xs: 12,
            md: 3
          }}
        >
          <Sidebar />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 9
          }}
        >
          {products && <Results products={products} />}
        </Grid>
      </Grid>

      <DrawerWrapperMobile
        sx={{ display: { md: 'none' } }}
        variant="temporary"
        anchor={theme.direction === 'rtl' ? 'right' : 'left'}
        open={mobileOpen}
        onClose={handleDrawerToggle}
      >
        {sidebarContent}
      </DrawerWrapperMobile>

      <Footer />
    </>
  );
}

ManagementProductsShop.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default ManagementProductsShop;
