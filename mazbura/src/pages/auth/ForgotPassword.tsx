import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/lib/validation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { useToast } from '@/components/ui/Toast';
import { apiService } from '@/services/api';
import { ROUTES } from '@/config/routes';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const email = watch('email');

  const onSubmit = async (data: ForgotPasswordInput) => {
    try {
      setIsLoading(true);
      await apiService.forgotPassword(data);

      showToast('Check your email for password reset instructions', 'success');
      setEmailSent(true);
    } catch (error: any) {
      console.error('[v0] Forgot password error:', error);
      showToast(
        error?.response?.data?.message || 'Failed to send reset email. Please try again.',
        'error'
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSent) {
    return (
      <AuthLayout title="Check your email" description="">
        <div className="space-y-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-teal/10 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-teal"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Email sent!
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              We&apos;ve sent password reset instructions to{' '}
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {email}
              </span>
            </p>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            Didn&apos;t receive the email? Check your spam folder or try a different email.
          </p>

          <Button
            onClick={() => setEmailSent(false)}
            variant="outline"
            fullWidth
          >
            Try another email
          </Button>

          <Link
            to={ROUTES.LOGIN}
            className="block text-sm text-signal-blue hover:text-blue-700 font-medium"
          >
            Back to sign in
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Reset password"
      description="Enter your email address and we&apos;ll send you a link to reset your password"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <Button
          type="submit"
          fullWidth
          loading={isLoading}
          disabled={isLoading}
        >
          Send reset link
        </Button>
      </form>

      <div className="mt-6 text-center">
        <Link
          to={ROUTES.LOGIN}
          className="text-sm text-signal-blue hover:text-blue-700 font-medium"
        >
          Back to sign in
        </Link>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
