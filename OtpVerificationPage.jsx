import { Form, Formik } from "formik";
import { Link } from "react-router-dom";
import AuthCard from "../../components/auth/AuthCard.jsx";
import AuthField from "../../components/auth/AuthField.jsx";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton.jsx";
import { colorTokens } from "../../designTokens.js";

export default function OtpVerificationPage() {
  return (
    <AuthCard
      eyebrow="One more step"
      title="Verify your code"
      description="Enter the six-digit verification code to continue."
      footer={
        <>
          <p>
            Need to start again?{" "}
            <Link className={colorTokens.brandLink} to="/auth/forgot-password">
              Back to account recovery
            </Link>
          </p>
          <p>
            Ready for the next step?{" "}
            <Link className={colorTokens.brandLink} to="/auth/reset-password">
              Reset your password
            </Link>
          </p>
        </>
      }
    >
      <Formik
        initialValues={{ code: "" }}
        onSubmit={(values) => console.log("Verify code", values)}
      >
        <Form noValidate className="flex flex-col gap-5">
          <AuthField
            label="6-digit verification code"
            name="code"
            placeholder="000000"
            autoComplete="one-time-code"
            inputMode="numeric"
            maxLength={6}
          />
          <AuthSubmitButton>Verify code</AuthSubmitButton>
        </Form>
      </Formik>
    </AuthCard>
  );
}
