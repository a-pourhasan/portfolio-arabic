import { useContext } from 'react';

import { useTheme } from '@mui/material/styles';
import { Box, Fab, Typography } from '@mui/material';

import mainContext from '../context';
import { NightlightOutlined, WbSunnyOutlined } from '@mui/icons-material';

const ThemeActionButton = () => {
  const theme = useTheme();
  const curMode = theme.palette.mode;
  const { handleThemeChange } = useContext(mainContext);

  return (
    <Box
      sx={{
        mb: 2,
        textAlign: 'left',
        display: {
          xs: 'none',
          md: 'block',
        },
      }}
    >
      <Fab
        aria-label="ThemeChanger"
        variant="extended"
        size="small"
        onClick={handleThemeChange}
        sx={{
          backgroundColor: 'box',
          pr: 2,
          ml: 2,
          color: 'action.default',
          '&:hover': {
            backgroundColor: 'box',
            transition: 'none',
          },
        }}
      >
        {curMode === 'dark' ? (
          <NightlightOutlined sx={{ mr: 1 }} />
        ) : (
          <WbSunnyOutlined sx={{ mr: 1 }} />
        )}
        {curMode === 'dark' ? (
          <Typography color="text.primary">الوضع المظلم</Typography>
        ) : (
          <Typography color="text.primary">الوضع الفاتح</Typography>
        )}
      </Fab>
    </Box>
  );
};

export default ThemeActionButton;
