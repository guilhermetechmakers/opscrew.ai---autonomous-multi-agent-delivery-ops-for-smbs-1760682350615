import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, CheckCircle, Mail, RefreshCw } from "lucide-react";
import { useEmailVerification, useResendVerification } from "@/hooks/useAuth";

export default function EmailVerificationPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [isVerified, setIsVerified] = useState(false);
  const [isResending, setIsResending] = useState(false);
  
  const emailVerification = useEmailVerification();
  const resendVerification = useResendVerification();

  const handleVerify = async () => {
    if (token) {
      try {
        await emailVerification.mutateAsync(token);
        setIsVerified(true);
      } catch (error) {
        // Error is handled by the mutation
      }
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    try {
      await resendVerification.mutateAsync();
    } catch (error) {
      // Error is handled by the mutation
    } finally {
      setIsResending(false);
    }
  };

  if (isVerified) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Email verified!</h2>
                  <p className="text-muted-foreground mb-6">
                    Your email has been successfully verified. You can now access your dashboard.
                  </p>
                  <Link to="/dashboard">
                    <Button className="w-full">
                      Go to Dashboard
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-2xl">OpsCrew.ai</span>
            </div>
            <p className="text-muted-foreground">
              Verify your email to get started
            </p>
          </div>

          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl text-center">Verify your email</CardTitle>
              <CardDescription className="text-center">
                We've sent a verification link to your email address. Please check your inbox and click the link to verify your account.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-blue-600" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Didn't receive the email? Check your spam folder or click the button below to resend.
                </p>
              </div>

              <div className="space-y-4">
                {token && (
                  <Button
                    onClick={handleVerify}
                    className="w-full"
                    disabled={emailVerification.isPending}
                  >
                    {emailVerification.isPending ? "Verifying..." : "Verify Email"}
                  </Button>
                )}
                
                <Button
                  variant="outline"
                  onClick={handleResend}
                  className="w-full"
                  disabled={isResending}
                >
                  {isResending ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Resending...
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 mr-2" />
                      Resend verification email
                    </>
                  )}
                </Button>
              </div>

              <div className="text-center text-sm">
                <span className="text-muted-foreground">Already verified? </span>
                <Link
                  to="/login"
                  className="text-primary hover:underline"
                >
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}