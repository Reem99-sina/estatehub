import { VerifyEmailForm } from "@/components/auth/verifyEmail";

export default async function VerifyEmailPage({
  params,
}: {
  params: Promise<{ email: string }>;
}) {
  const { email } = await params;

  return <VerifyEmailForm email={decodeURIComponent(email)} />;
}