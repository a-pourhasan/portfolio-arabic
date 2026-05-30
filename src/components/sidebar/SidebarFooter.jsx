import { Box, Typography } from '@mui/material';
import { CopyrightRounded } from '@mui/icons-material';

const SidebarFooter = () => {
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexGrow: 1,
          flexDirection: 'column',
          justifyContent: 'end',
          alignItems: 'center',
          height: 100,
        }}
      >
        <Typography variant="subtitle2">
          تم التصميم بواسطة Amir Front Developer
        </Typography>
        <Typography variant="caption" sx={{ mt: 2 }}>
          © 2026 جميع الحقوق محفوظة {''}
          <CopyrightRounded sx={{ verticalAlign: 'middle', height: 16 }} />
        </Typography>
      </Box>
    </>
  );
};

export default SidebarFooter;
