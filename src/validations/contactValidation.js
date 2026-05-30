import * as Yup from 'yup';

export const contactValidationSchema = Yup.object().shape({
  fullName: Yup.string().required('اسم المستخدم واللقب مطلوبان'),
  email: Yup.string()
    .email('البريد الإلكتروني غير صالح')
    .required('عنوان البريد الإلكتروني مطلوب'),
  subject: Yup.string().required('كتابة عنوان الرسالة إلزامية'),
  message: Yup.string().required('كتابة الرسالة إلزامية'),
  recaptcha: Yup.string().required('كلمة التحقق مطلوبة'),
});
