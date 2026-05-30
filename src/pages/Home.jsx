import { useEffect, useRef, useState } from 'react';

import { Box, Typography } from '@mui/material';
import Typed from 'typed.js';
import TextTransition, { presets } from 'react-text-transition';
import { Helmet } from 'react-helmet-async';

const Home = ({ pageTitle }) => {
  const [index, setIndex] = useState(0);
  const nameEl = useRef(null);

  const strings = [
    'أنا مطوّر ويب',
    'مع التركيز على تطوير الواجهة الأمامية',
    'مهتم بتصميم واجهات مستخدم سهلة الاستخدام وتجربة مستخدم سلسة',
  ];

  useEffect(() => {
    const typedName = new Typed(nameEl.current, {
      strings: ['أمير حسين بورحسن'],
      typeSpeed: 90,
      backSpeed: 80,
      backDelay: 50,
      showCursor: false,
    });

    const stringsTransition = setInterval(() => {
      setIndex((index) => index + 1);
    }, 2000);

    return () => {
      typedName.destroy();
      clearInterval(stringsTransition);
    };
  }, []);

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>

      <Typography variant="h3" ref={nameEl}></Typography>

      <TextTransition springConfig={presets.slow}>
        <Typography
          variant="h4"
          color="background.primary"
          dir="rtl"
          textAlign="center"
          sx={{ marginTop: 2 }}
        >
          {strings[index % strings.length]}
        </Typography>
      </TextTransition>
    </Box>
  );
};

export default Home;
