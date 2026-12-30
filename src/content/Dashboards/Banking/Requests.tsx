import {
  Typography,
  Box,
  Avatar,
  Card,
  CardContent,
  styled
} from '@mui/material';

import { useTranslation } from 'react-i18next';
import ArrowDownwardTwoTone from '@mui/icons-material/ArrowDownwardTwoTone';
import RequestPageTwoTone from '@mui/icons-material/RequestPageTwoTone';

const AvatarWrapper = styled(Avatar)(
  ({ theme }) => `
      background: ${theme.colors.gradients.purple1};
      color:  ${theme.palette.primary.contrastText};
`
);

const ArrowDownwardWrapper = styled(ArrowDownwardTwoTone)(
  ({ theme }) => `
      color:  ${theme.palette.error.main};
`
);

function Requests() {
  const { t }: { t: any } = useTranslation();

  const data = {
    value: '$4,486'
  };

  return (
    <Card>
      <CardContent>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <AvatarWrapper>
            <RequestPageTwoTone />
          </AvatarWrapper>
          <Typography
            variant="body1"
            component="div"
            sx={{
              color: 'text.secondary',
              ml: 1
            }}
          >
            {t('Requests')}
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            ml: -1.5,
            py: 3,
            justifyContent: 'center'
          }}
        >
          <ArrowDownwardWrapper />
          <Typography
            variant="h2"
            sx={{
              color: 'text.primary'
            }}
          >
            {data.value}
          </Typography>
        </Box>
        <Typography
          align="center"
          variant="body2"
          component="div"
          sx={{
            color: 'text.secondary'
          }}
        >
          <b>-23%</b> less than last week
        </Typography>
      </CardContent>
    </Card>
  );
}

export default Requests;
