import {
  Button,
  CardActions,
  CardContent,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { EmailRounded, FaceRounded, SubjectRounded } from '@mui/icons-material';
import ReCAPTCHA from 'react-google-recaptcha';
import { useFormik } from 'formik';
import { useTheme } from '@mui/material/styles';

import { contactValidationSchema } from '../../validations/contactValidation';

const ContactForm = () => {
  const theme = useTheme();

  const contactInputNames = {
    fullName: '',
    email: '',
    subject: '',
    message: '',
    recaptcha: '',
  };

  const formik = useFormik({
    initialValues: contactInputNames,
    onSubmit: (values) => {
      console.log('Form Values: ', values);
    },
    validationSchema: contactValidationSchema,
  });

  return (
    <form autoComplete="off" onSubmit={formik.handleSubmit}>
      <CardContent sx={{ pb: 0 }}>
        <Grid container>
          <Grid xs={12} sx={{ direction: 'ltr' }}>
            <Grid container spacing={2} justifyContent="center">
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="الاسم الكامل"
                  variant="outlined"
                  name="fullName"
                  helperText={
                    formik.touched.fullName ? formik.errors.fullName : null
                  }
                  error={Boolean(
                    formik.touched.fullName && formik.errors.fullName,
                  )}
                  value={formik.values?.fullName}
                  onChange={formik.handleChange}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <FaceRounded />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="عنوان البريد الإلكتروني"
                  variant="outlined"
                  name="email"
                  helperText={formik.touched.email ? formik.errors.email : null}
                  error={Boolean(formik.touched.email && formik.errors.email)}
                  value={formik.values?.email}
                  onChange={formik.handleChange}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <EmailRounded />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="العنوان"
                  variant="outlined"
                  name="subject"
                  helperText={
                    formik.touched.subject ? formik.errors.subject : null
                  }
                  error={Boolean(
                    formik.touched.subject && formik.errors.subject,
                  )}
                  value={formik.values?.subject}
                  onChange={formik.handleChange}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <SubjectRounded />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  size="small"
                  label="نص الرسالة"
                  variant="outlined"
                  name="message"
                  helperText={
                    formik.touched.message ? formik.errors.message : null
                  }
                  error={Boolean(
                    formik.touched.message && formik.errors.message,
                  )}
                  value={formik.values?.message}
                  onChange={formik.handleChange}
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </CardContent>
      <CardActions sx={{ alignItems: 'end', flexDirection: 'column', pr: 2.5 }}>
        <ReCAPTCHA
          sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
          theme={theme.palette.mode}
          hl="fa"
          onChange={(value) => {
            formik.setFieldValue('recaptcha', value);
          }}
        />
        {formik.errors.recaptcha && formik.touched.recaptcha && (
          <Typography variant="caption" color="error">
            {formik.errors.recaptcha}
          </Typography>
        )}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: 'action.default',
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          }}
        >
          إرسال
        </Button>
      </CardActions>
    </form>
  );
};

export default ContactForm;
