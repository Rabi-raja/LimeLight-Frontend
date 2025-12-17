import React from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is Required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is Required'),
});

const Login = () => {
  return (
    <div className="container">
      <h1>Form</h1>
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          try {
            // Use string for method and add missing parentheses for fetch options
            const response = await fetch('http://localhost:8000/api/v1/user/login-user', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(values),
            });

            const data = await response.json();

            if (response.ok) {
              alert('Login successful! Welcome! ' + data.user.name);
              resetForm();
            } else {
              alert('Login failed: ' + data.message);
            }
          } catch (error) {
            alert('Error: ' + error.message);
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          isSubmitting,
        }) => (
          <form onSubmit={handleSubmit}>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.email}
                className="form-control form_input"
              />
              <p className="form_error">{errors.email && touched.email && errors.email}</p>
            </div>
            <div>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.password}
                className="form-control form_input"
              />
              <p className="form_error">{errors.password && touched.password && errors.password}</p>
            </div>

            <button type="submit" disabled={isSubmitting}>
              Submit
            </button>
          </form>
        )}
      </Formik>
    </div>
  );
};

export default Login;
