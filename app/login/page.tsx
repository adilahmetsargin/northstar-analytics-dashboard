import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="container flex min-h-screen items-center justify-center py-10">
      <section className="w-full max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <p className="text-sm text-muted-foreground">Northstar Analytics</p>
          <h1 className="text-3xl font-semibold">Sign in</h1>
        </div>
        <LoginForm />
      </section>
    </main>
  );
}
