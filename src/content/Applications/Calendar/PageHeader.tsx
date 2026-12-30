import { FC } from 'react';
import { Typography, Button, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import EventTwoToneIcon from '@mui/icons-material/EventTwoTone';
import PropTypes from 'prop-types';

interface PageHeaderProps {
  handleCreateEvent?: () => void;
}

const PageHeader: FC<PageHeaderProps> = ({ handleCreateEvent = () => {} }) => {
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
          {t('Events')}
        </Typography>
      </Grid>
      <Grid>
        <Button
          sx={{
            mt: { xs: 2, md: 0 }
          }}
          onClick={handleCreateEvent}
          variant="contained"
          color="primary"
          startIcon={<EventTwoToneIcon fontSize="small" />}
        >
          {t('Add meeting')}
        </Button>
      </Grid>
    </Grid>
  );
};

PageHeader.propTypes = {
  handleCreateEvent: PropTypes.func
};

export default PageHeader;
