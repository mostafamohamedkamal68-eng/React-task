import { Form, Formik } from "formik";
import { Link } from "react-router-dom";
import AuthCard from "../../components/auth/AuthCard.jsx";
import AuthField from "../../components/auth/AuthField.jsx";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton.jsx";
import { colorTokens } from "../../designTokens.js";

export default function ResetPasswordPage() {
  return (
    <AuthCard
      eyebrow="Almost there"
      title="Set a new password"
      description="Choose a new password for your Marketly account."
      footer={
        <p>
          Need to verify your code again?{" "}
          <Link className={colorTokens.brandLink} to="/auth/otp-verification">
            Back to verification
          </Link>
        </p>
      }
    >
      <Formik
        initialValues={{ password: "", confirmPassword: "" }}
        onSubmit={(values) => console.log("Save new password", values)}
      >
        <Form noValidate className="flex flex-col gap-5">
          <AuthField
            label="New password" name="password" type="password"
            placeholder="Enter a new password"
            autoComplete="new-password"
          />
          <AuthField
            label="Confirm new password" name="confirmPassword" type="password" placeholder="Re-enter your new password"
            autoComplete="new-password"
          />
          <AuthSubmitButton>Save new password</AuthSubmitButton>
        </Form>
      </Formik>
    </AuthCard>
  );
}
