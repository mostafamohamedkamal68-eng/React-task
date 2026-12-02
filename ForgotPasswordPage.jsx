import { Form, Formik } from "formik";
import { Link } from "react-router-dom";
import AuthCard from "../../components/auth/AuthCard.jsx";
import AuthField from "../../components/auth/AuthField.jsx";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton.jsx";
import { colorTokens } from "../../designTokens.js";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      eyebrow="Account recovery"
      title="Forgot your password?"
      description="Enter your email address to continue to the verification step."
      footer={
        <>
          <p>
            Remembered it?{" "}
            <Link className={colorTokens.brandLink} to="/auth/login">
              Back to sign in
            </Link>
          </p>
          <p>
            Already have a code?{" "}
            <Link className={colorTokens.brandLink} to="/auth/otp-verification">
              Verify it
            </Link>
          </p>
        </>
      }
    >
      <Formik
        initialValues={{ email: "" }}
        onSubmit={(values) => console.log("Continue account recovery", values)}
      >
        <Form noValidate className="flex flex-col gap-5">
          <AuthField
            label="Email address"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
          <AuthSubmitButton>Continue</AuthSubmitButton>
        </Form>
      </Formik>
    </AuthCard>
  );
}
