import { Box, Stack, Card, Typography, Divider } from '@mui/material';

import { useTranslation } from 'react-i18next';
import Text from 'src/components/Text';
import PersonTwoToneIcon from '@mui/icons-material/PersonTwoTone';
import SubscriptionsTwoToneIcon from '@mui/icons-material/SubscriptionsTwoTone';
import MonetizationOnTwoToneIcon from '@mui/icons-material/MonetizationOnTwoTone';

function Block1() {
  const { t }: { t: any } = useTranslation();

  return (
    <Card>
      <Stack
        direction="row"
        divider={<Divider orientation="vertical" flexItem />}
        spacing={0}
        sx={{
          justifyContent: 'space-evenly',
          alignItems: 'stretch'
        }}
      >
        <Box
          sx={{
            p: 2,
            textAlign: 'center'
          }}
        >
          <Text color="warning">
            <MonetizationOnTwoToneIcon fontSize="large" />
          </Text>
          <Typography variant="h3">$9,658</Typography>
          <Typography variant="subtitle2">{t('revenue')}</Typography>
        </Box>
        <Box
          sx={{
            p: 2,
            textAlign: 'center'
          }}
        >
          <Text color="success">
            <PersonTwoToneIcon fontSize="large" />
          </Text>
          <Typography variant="h3">23,594</Typography>
          <Typography variant="subtitle2">{t('users')}</Typography>
        </Box>
        <Box
          sx={{
            p: 2,
            textAlign: 'center'
          }}
        >
          <Text color="info">
            <SubscriptionsTwoToneIcon fontSize="large" />
          </Text>
          <Typography variant="h3">1,064</Typography>
          <Typography variant="subtitle2">{t('orders')}</Typography>
        </Box>
      </Stack>
    </Card>
  );
}

export default Block1;
