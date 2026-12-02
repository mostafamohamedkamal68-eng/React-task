import { Form, Formik } from "formik";
import { Link } from "react-router-dom";
import AuthCard from "../../components/auth/AuthCard.jsx";
import AuthField from "../../components/auth/AuthField.jsx";
import AuthSubmitButton from "../../components/auth/AuthSubmitButton.jsx";
import { colorTokens } from "../../designTokens.js";

export default function RegisterPage() {
  return (
    <AuthCard
      eyebrow="Join Marketly"
      title="Create your account"
      description="Save your details and enjoy a smoother checkout next time."
      footer={
        <p>
          Already have an account?{" "}
          <Link className={colorTokens.brandLink} to="/auth/login">
            Sign in
          </Link>
        </p>
      }
    >
      <Formik
        initialValues={{ firstName: "", lastName: "", email: "", password: "" }}
        onSubmit={(values) => console.log("Create account", values)}
      >
        <Form noValidate className="flex flex-col gap-5">
          <AuthField
            label="First name"
            name="firstName"
            placeholder="First name"
            autoComplete="given-name"
          />
          <AuthField
            label="Last name"
            name="lastName"
            placeholder="Last name"
            autoComplete="family-name"
          />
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
            placeholder="Create a password"
            autoComplete="new-password"
          />
          <AuthSubmitButton>Create account</AuthSubmitButton>
        </Form>
      </Formik>
    </AuthCard>
  );
}
