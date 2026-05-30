import { Card, CardContent } from '@mui/material';
import Grid from '@mui/material/Grid';
import { Helmet } from 'react-helmet-async';

import avatar from '../assets/avatar02.svg';
import { Skills, DevInfo } from '../components/pages';
import { CustomDivider, CustomAvatar } from '../components/common';

const About = ({ pageTitle }) => {
  return (
    <Card
      sx={{
        height: '100vh',
        backgroundColor: 'transparent',
        overflowY: 'scroll',
      }}
    >
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>

      <CardContent>
        <CustomDivider context="نبذة عني" />

        <Grid container sx={{ mx: 3 }} flexDirection="row-reverse">
          <Grid item xs={0} md={4}>
            <CustomAvatar avatar={avatar} size={250} fallback="AP" />
          </Grid>

          <Grid
            item
            xs={12}
            md={8}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-end',
            }}
          >
            <DevInfo info="الاسم واللقب" infoValue="أمير حسين بورحسن"></DevInfo>
            <DevInfo info="تاريخ الميلاد" infoValue="29/01/1994"></DevInfo>
            <DevInfo info="مكان الولادة" infoValue="طهران"></DevInfo>
            <DevInfo info="مقيم" infoValue="يريفان"></DevInfo>
            <DevInfo
              info="البريد الإلكتروني"
              infoValue="amir.frontdeveloper@gmail.com"
            ></DevInfo>
          </Grid>
        </Grid>

        <CustomDivider context="المهارات" />

        <Skills />
      </CardContent>
    </Card>
  );
};

export default About;
