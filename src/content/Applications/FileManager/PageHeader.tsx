import { Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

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
          {t('File Manager')}
        </Typography>
      </Grid>
    </Grid>
  );
}

export default PageHeader;
