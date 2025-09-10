import SignUpForm from "../auth/SignUpForm";

export default function SignUpPage() {
  return (
    <div
      className="container"
      style={{ display: "grid", placeItems: "center" }}
    >
      <SignUpForm />
    </div>
  );
}
