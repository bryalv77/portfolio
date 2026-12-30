import { Grid, Typography, Avatar, useTheme } from '@mui/material';
import { useAuth } from 'src/hooks/useAuth';
import { useTranslation } from 'react-i18next';

function PageHeader() {
  const { t }: { t: any } = useTranslation();
  const { user } = useAuth();
  const theme = useTheme();

  return (
    <Grid
      container
      sx={{
        alignItems: 'center'
      }}
    >
      <Grid>
        <Avatar
          sx={{
            mr: 2,
            width: theme.spacing(8),
            height: theme.spacing(8)
          }}
          variant="rounded"
          alt={user.name}
          src={user.avatar}
        />
      </Grid>
      <Grid>
        <Typography variant="h3" component="h3" gutterBottom>
          {t('Welcome')}, {user.name}!
        </Typography>
      </Grid>
    </Grid>
  );
}

export default PageHeader;
