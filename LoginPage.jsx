import { Field, Form, Formik } from "formik";
import { Link } from "react-router-dom";
import AuthCard from "../../components/auth/AuthCard.jsx";
import AuthField from "../../components/auth/AuthField.jsx";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton.jsx";
import { colorTokens } from "../../designTokens.js";

export default function LoginPage() {
  return (
    <AuthCard
      eyebrow="Welcome back"
      title="Sign in to your account"
      description="Pick up where you left off and get back to the things you love."
      footer={
        <>
          <p>
            New to Marketly?{" "}
            <Link className={colorTokens.brandLink} to="/auth/register">
              Create an account
            </Link>
          </p>
          <p>
            <Link className={colorTokens.brandLink} to="/auth/forgot-password">
              Forgot password?
            </Link>
          </p>
        </>
      }
    >
      <Formik
        initialValues={{ email: "", password: "", rememberMe: false }}
        onSubmit={(values) => console.log("Sign in", values)}
      >
        <Form noValidate className="flex flex-col gap-5">
          <AuthField
            label="Email address"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
          <AuthField
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
          />
          <label className={"flex items-center gap-2 text-sm " + colorTokens.muted}>
            <Field
              name="rememberMe"
              type="checkbox"
              className={"size-4 " + colorTokens.checkbox}
            />
            Remember me
          </label>
          <AuthSubmitButton>Sign in</AuthSubmitButton>
        </Form>
      </Formik>
    </AuthCard>
  );
}
