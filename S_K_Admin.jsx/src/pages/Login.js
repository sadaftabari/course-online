import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Facebook, Twitter, Mail, GitHub } from "react-feather";
import InputPasswordToggle from "@components/input-password-toggle";

import {
  Row,
  Col,
  CardTitle,
  CardText,
  Form,
  Label,
  Input,
  Button,
} from "reactstrap";

import "@styles/react/pages/page-authentication.scss";

import { PostLogin } from "../services/postLogin";
import { GetUserDetail } from "../services/getUserDetail";

import { Formik } from "formik";
import * as Yup from "yup";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async (values, { setSubmitting }) => {
    try {
      const data = await PostLogin(
        values.email,
        values.password,
        values.rememberMe
      );
console.log("data,",data);

      localStorage.setItem("jwt", data.token);
      localStorage.setItem("userId", data.id);
      localStorage.setItem("roles", data.roles);

      const userdata = await GetUserDetail();
      console.log("userdata",userdata);
      

      localStorage.setItem("userdata", JSON.stringify(userdata));

      navigate("/");
    } catch (error) {
      console.error("خطا در ورود:", error.message);
      alert(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper auth-cover">
      <Row className="auth-inner m-0">

        {/* LEFT IMAGE */}
        <Col className="d-none d-lg-flex align-items-center p-5" lg="8" sm="12">
          <div className="w-100 d-flex align-items-center justify-content-center px-5">
            <img
              className="img-fluid"
              src="/src/assets/images/pages/login-v2.svg"
              alt="Login Cover"
            />
          </div>
        </Col>

        {/* RIGHT FORM */}
        <Col className="d-flex align-items-center auth-bg px-2 p-lg-5" lg="4" sm="12">
          <Col className="px-xl-2 mx-auto" sm="8" md="6" lg="12">

            <CardTitle tag="h2" className="fw-bold mb-1">
              Welcome 👋
            </CardTitle>

            <CardText className="mb-2">
              Please sign-in to your account
            </CardText>

            <Formik
              initialValues={{
                email: "",
                password: "",
                rememberMe: false,
              }}
              validationSchema={Yup.object({
                email: Yup.string().email().required(),
                password: Yup.string().required(),
              })}
              onSubmit={handleLogin}
            >
              {({
                values,
                handleChange,
                handleSubmit,
                isSubmitting,
                setFieldValue,
              }) => (
                <Form onSubmit={handleSubmit} className="auth-login-form mt-2">

                  {/* EMAIL */}
                  <div className="mb-1">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={values.email}
                      onChange={handleChange}
                    />
                  </div>

                  {/* PASSWORD */}
                  <div className="mb-1">
                    <Label>Password</Label>
                    <InputPasswordToggle
                      name="password"
                      value={values.password}
                      onChange={handleChange}
                    />
                  </div>

                  {/* REMEMBER */}
                  <div className="form-check mb-1">
                    <Input
                      type="checkbox"
                      checked={values.rememberMe}
                      onChange={(e) =>
                        setFieldValue("rememberMe", e.target.checked)
                      }
                    />
                    <Label className="form-check-label">
                      Remember Me
                    </Label>
                  </div>

                  {/* SUBMIT */}
                  <Button
                    type="submit"
                    color="primary"
                    block
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Loading..." : "Sign in"}
                  </Button>

                </Form>
              )}
            </Formik>

            <p className="text-center mt-2">
              <span className="me-25">New here?</span>
              <Link to="/register">Create account</Link>
            </p>

            <div className="divider my-2">
              <div className="divider-text">or</div>
            </div>

            <div className="auth-footer-btn d-flex justify-content-center">
              <Button color="facebook"><Facebook size={14} /></Button>
              <Button color="twitter"><Twitter size={14} /></Button>
              <Button color="google"><Mail size={14} /></Button>
              <Button color="github"><GitHub size={14} /></Button>
            </div>

          </Col>
        </Col>
      </Row>
    </div>
  );
};

export default Login;