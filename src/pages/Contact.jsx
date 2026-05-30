import { useEffect, useState } from 'react';

import { Card, CardContent, Fade, Typography } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import Grid from '@mui/material/Grid';

import worldMap from '../assets/map.svg';
import CustomDivider from '../components/common/CustomDivider';
import { ContactForm } from '../components/pages';

const Contact = ({ pageTitle }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    return () => {
      setLoading(false);
    };
  }, []);

  return (
    <Card
      sx={{
        height: '100vh',
        backgroundColor: 'transparent',
        overflowY: 'scroll',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>

      <CardContent>
        <CustomDivider context="التواصل معي" />

        <Grid container sx={{ mt: 5, justifyContent: 'space-evenly' }}>
          <Fade
            direction="up"
            in={loading}
            timeout={300}
            style={{
              transitionDelay: loading ? '200ms' : '0ms',
            }}
          >
            <Grid item xs={12} sm={12} md={7}>
              <Card sx={{ backgroundColor: 'box' }}>
                <ContactForm />
              </Card>
            </Grid>
          </Fade>

          <Fade
            direction="up"
            in={loading}
            timeout={300}
            style={{
              transitionDelay: loading ? '200ms' : '0ms',
            }}
          >
            <Grid
              item
              xs={0}
              sm={0}
              md={4}
              sx={{
                textAlign: 'center',
                backgroundImage: `url(${worldMap})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                height: '350px',
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  mt: 12,
                  display: {
                    xs: 'none',
                    sm: 'none',
                    md: 'block',
                  },
                }}
              >
                تعال نتحدث عن كل شيء معًا
              </Typography>
            </Grid>
          </Fade>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default Contact;
