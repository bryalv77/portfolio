import { useTranslation } from 'react-i18next';
import Link from 'src/components/Link';

import { Grid, Typography, Button } from '@mui/material';
import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';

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
        <Typography variant="h3" component="h3" gutterBottom>
          {t('Products')}
        </Typography>
      </Grid>
      <Grid>
        <Button
          sx={{
            mt: { xs: 2, sm: 0 }
          }}
          component={Link}
          href="/management/commerce/products/create"
          variant="contained"
          startIcon={<AddTwoToneIcon fontSize="small" />}
        >
          {t('Create product')}
        </Button>
      </Grid>
    </Grid>
  );
}

export default PageHeader;
