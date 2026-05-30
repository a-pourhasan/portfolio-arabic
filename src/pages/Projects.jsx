import { Card, CardContent } from '@mui/material';
import Grid from '@mui/material/Grid';

import { Certificates, Skills, Jobs, Educations } from '../assets/resume';
import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from 'react';
import { Project } from '../components/pages';
import CustomDivider from '../components/common/CustomDivider';

const Projects = ({ pageTitle }) => {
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
        <CustomDivider context="أعمالي" />

        <Grid container spacing={3} sx={{ px: 4 }} dir="rtl">
          <Project
            loading={loading}
            img={Educations}
            title="التعليم"
            context={
              <>
                بكالوريوس في علوم الحاسوب من جامعة جيلان
                <br />
                ماجستير في هندسة الحاسوب (معمارية الحاسوب) من جامعة أصفهان
              </>
            }
            loadingTime="100ms"
          />

          <Project
            loading={loading}
            img={Jobs}
            title="الخبرات العملية"
            context={
              <>
                3 أشهر تدريب عملي كمطوّر ويب في شركة اعتماد هوشمند آینده
                <br />7 سنوات كمطوّر ويب في شركة داده‌کاوان توسن
              </>
            }
            loadingTime="200ms"
          />

          <Project
            loading={loading}
            img={Skills}
            title="المهارات"
            context={
              <>
                <p dir="ltr">
                  HTML , CSS , JavaScript , React , AngularJs , MUI , C# , Git
                </p>
              </>
            }
            loadingTime="300ms"
          />

          <Project
            loading={loading}
            img={Certificates}
            title="الشهادات"
            context={
              <>
                دورة HTML/CSS على منصة كورسيرا من شركة ميتا
                <br />
                دورة JavaScript على منصة كورسيرا من شركة ميتا
              </>
            }
            loadingTime="400ms"
          />
        </Grid>
      </CardContent>
    </Card>
  );
};

export default Projects;
