import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%)",
    }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "8px" }}>
          Welcome back 👋
        </h1>
        <p style={{ color: "#6b7280", marginBottom: "24px" }}>
          Sign in to continue chatting
        </p>
        <SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" />
      </div>
    </main>
  );
}