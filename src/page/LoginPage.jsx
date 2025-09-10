import LoginForm from "../auth/LoginForm";

export default function LogingPage() {
  return (
    <div
      className="container"
      style={{ display: "grid", placeItems: "center" }}
    >
      <LoginForm />
    </div>
  );
}
