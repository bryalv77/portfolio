import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

function PageHeader() {
  const { t }: { t: any } = useTranslation();

  return (
    <Box>
      <Typography variant="h3" component="h3">
        {t('Large Sparklines')}
      </Typography>
    </Box>
  );
}

export default PageHeader;
