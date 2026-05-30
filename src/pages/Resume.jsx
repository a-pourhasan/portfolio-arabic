import { useEffect, useState } from 'react';

import { Card, CardContent } from '@mui/material';
import Grid from '@mui/material/Grid';
import { Helmet } from 'react-helmet-async';

import CustomDivider from '../components/common/CustomDivider';
import { DevEduTimeline, DevExpTimeline } from '../components/pages';
import { ResumeDivider } from '../components/common';

const Resume = ({ pageTitle }) => {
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
        overflowY: 'scroll',
        backgroundColor: 'transparent',
      }}
    >
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>
      <CardContent>
        <CustomDivider context="سيرتي الذاتية" />

        <Grid container sx={{ mt: 4 }}>
          <Grid xs={6}>
            <ResumeDivider fallback="الخبرات العملية" icon="job" />

            <DevExpTimeline loading={loading} />
          </Grid>

          <Grid xs={6}>
            <ResumeDivider fallback="التعليم" icon="school" />

            <DevEduTimeline loading={loading} />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default Resume;
