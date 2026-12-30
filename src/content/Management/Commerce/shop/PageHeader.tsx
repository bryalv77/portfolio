import Link from 'src/components/Link';
import { Box, Grid, Typography, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';

function PageHeader() {
  const { t }: { t: any } = useTranslation();

  return (
    <Grid
      container
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <Grid>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Box>
            <Typography variant="h3" component="h3" gutterBottom>
              {t('Storefront')}
            </Typography>
          </Box>
        </Box>
      </Grid>
      <Grid>
        <Button
          sx={{
            mt: { xs: 2, sm: 0 }
          }}
          component={Link}
          startIcon={<EditTwoToneIcon />}
          href="/management/commerce/products"
          variant="contained"
        >
          {t('Manage products')}
        </Button>
      </Grid>
    </Grid>
  );
}

export default PageHeader;
