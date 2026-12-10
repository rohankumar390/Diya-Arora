'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import HCaptcha from '@hcaptcha/react-hcaptcha';
import { useTheme } from 'next-themes';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Info, Lock } from 'lucide-react';
import {
  ENQUIRY_CATEGORIES,
  enquirySchema,
  type EnquiryFormInput,
  type EnquiryFormValues,
} from '@/lib/validation';
import { cn } from '@/lib/utils';

const emptySubscribe = () => () => {};

interface EnquiryFormProps {
  isFormAvailable: boolean;
  web3FormsAccessKey: string | null;
  hCaptchaSiteKey: string;
}

export function EnquiryForm({
  isFormAvailable,
  web3FormsAccessKey,
  hCaptchaSiteKey,
}: EnquiryFormProps) {
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message: string | null;
  }>({ status: 'idle', message: null });
  const [captchaResetTick, setCaptchaResetTick] = useState(0);
  const captchaRef = useRef<HCaptcha | null>(null);
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const resolvedAccessKey =
    web3FormsAccessKey ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
    null;
  const canSubmit = isFormAvailable && Boolean(resolvedAccessKey);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormInput, unknown, EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      category: 'General enquiry',
      message: '',
      privacyAccepted: false,
      website: '',
      hCaptchaToken: '',
    },
  });

  useEffect(() => {
    if (captchaResetTick > 0) {
      captchaRef.current?.resetCaptcha();
    }
  }, [captchaResetTick]);

  const onSubmit = async (values: EnquiryFormValues) => {
    if (
      !canSubmit ||
      !resolvedAccessKey ||
      submitState.status === 'submitting'
    ) {
      return;
    }

    if (values.website && values.website.length > 0) {
      setSubmitState({
        status: 'error',
        message: 'Unable to process this submission.',
      });
      return;
    }

    if (!values.hCaptchaToken) {
      setSubmitState({
        status: 'error',
        message: 'Please complete the hCaptcha verification before sending.',
      });
      return;
    }

    setSubmitState({ status: 'submitting', message: null });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: resolvedAccessKey,
          subject: 'New Website Enquiry | Diya Arora',
          from_name: 'Diya Arora Website',
          replyto: values.email,
          name: values.fullName,
          email: values.email,
          phone: values.phone || 'Not provided',
          category: values.category,
          message: values.message,
          botcheck: false,
          'h-captcha-response': values.hCaptchaToken,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !data?.success) {
        setValue('hCaptchaToken', '');
        setCaptchaResetTick((prev) => prev + 1);
        setSubmitState({
          status: 'error',
          message:
            data?.message ||
            'Your enquiry could not be submitted right now. Please try again later.',
        });
        return;
      }

      // Reset the form and hCaptcha only after a confirmed successful API response
      reset();
      setCaptchaResetTick((prev) => prev + 1);
      setSubmitState({
        status: 'success',
        message:
          'Thank you for your general enquiry. Your message has been sent.',
      });
    } catch {
      setValue('hCaptchaToken', '');
      setCaptchaResetTick((prev) => prev + 1);
      setSubmitState({
        status: 'error',
        message:
          'A network error interrupted your submission. Please try again shortly.',
      });
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-subtle)] sm:p-10">
      {!canSubmit && (
        <div
          role="status"
          className="mb-7 flex items-start gap-3 rounded-xl border border-[var(--accent-primary)]/35 bg-[var(--accent-soft)] p-4 text-sm text-[var(--text-primary)]"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
            aria-hidden="true"
          />
          <div>
            <p className="font-medium">
              Enquiry form submissions are not yet active
            </p>
            <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
              Online message delivery is disabled until the Web3Forms access key
              is configured. You may preview the form structure below while
              contact details are being finalised.
            </p>
          </div>
        </div>
      )}

      {/* Non-clinical & non-emergency advisory */}
      <div className="mb-8 border-l-2 border-[var(--accent-primary)] bg-[var(--bg-secondary)]/70 p-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
        <strong className="font-medium text-[var(--text-primary)]">
          Important notice:
        </strong>{' '}
        This form is strictly for general enquiries, educational collaborations,
        or networking. Please{' '}
        <strong className="font-medium text-[var(--text-primary)]">
          do not include
        </strong>{' '}
        medical records, mental health diagnoses, sensitive personal health
        information, or urgent/emergency requests.
      </div>

      {submitState.status === 'success' && submitState.message && (
        <div
          role="status"
          className="mb-8 flex items-start gap-3 rounded-xl border border-[var(--accent-primary)] bg-[var(--accent-soft)] p-4 text-sm text-[var(--text-primary)]"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
            aria-hidden="true"
          />
          <p>{submitState.message}</p>
        </div>
      )}

      {submitState.status === 'error' && submitState.message && (
        <div
          role="alert"
          className="mb-8 flex items-start gap-3 rounded-xl border border-red-700/40 bg-red-50 p-4 text-sm text-red-900 dark:border-red-400/40 dark:bg-red-950/40 dark:text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{submitState.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Honeypot anti-spam field — hidden from humans & assistive tech */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase"
            >
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              maxLength={100}
              aria-required="true"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              {...register('fullName')}
              className={cn(
                'w-full rounded-lg border bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-secondary)]/70',
                errors.fullName
                  ? 'border-red-700 dark:border-red-400'
                  : 'border-[var(--border-hairline)] focus:border-[var(--accent-primary)]'
              )}
              placeholder="Your full name"
            />
            {errors.fullName && (
              <p
                id="fullName-error"
                role="alert"
                className="mt-1.5 text-xs text-red-700 dark:text-red-300"
              >
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase"
            >
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              maxLength={160}
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              {...register('email')}
              className={cn(
                'w-full rounded-lg border bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-secondary)]/70',
                errors.email
                  ? 'border-red-700 dark:border-red-400'
                  : 'border-[var(--border-hairline)] focus:border-[var(--accent-primary)]'
              )}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p
                id="email-error"
                role="alert"
                className="mt-1.5 text-xs text-red-700 dark:text-red-300"
              >
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase"
            >
              Phone Number{' '}
              <span className="font-normal text-[var(--text-secondary)] normal-case">
                (Optional)
              </span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              maxLength={24}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              {...register('phone')}
              className={cn(
                'w-full rounded-lg border bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-secondary)]/70',
                errors.phone
                  ? 'border-red-700 dark:border-red-400'
                  : 'border-[var(--border-hairline)] focus:border-[var(--accent-primary)]'
              )}
              placeholder="+91 ..."
            />
            {errors.phone && (
              <p
                id="phone-error"
                role="alert"
                className="mt-1.5 text-xs text-red-700 dark:text-red-300"
              >
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase"
            >
              Enquiry Category <span aria-hidden="true">*</span>
            </label>
            <select
              id="category"
              aria-required="true"
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'category-error' : undefined}
              {...register('category')}
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--accent-primary)]"
            >
              {ENQUIRY_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p
                id="category-error"
                role="alert"
                className="mt-1.5 text-xs text-red-700 dark:text-red-300"
              >
                {errors.category.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase"
          >
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            maxLength={2000}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'message-error message-hint' : 'message-hint'
            }
            {...register('message')}
            className={cn(
              'w-full rounded-lg border bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-secondary)]/70',
              errors.message
                ? 'border-red-700 dark:border-red-400'
                : 'border-[var(--border-hairline)] focus:border-[var(--accent-primary)]'
            )}
            placeholder="Share a brief note regarding your general enquiry or collaboration idea..."
          />
          <p
            id="message-hint"
            className="mt-1.5 text-xs text-[var(--text-secondary)]"
          >
            Up to 2,000 characters. Keep enquiries general and non-clinical.
          </p>
          {errors.message && (
            <p
              id="message-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700 dark:text-red-300"
            >
              {errors.message.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            <input
              type="checkbox"
              aria-required="true"
              aria-invalid={Boolean(errors.privacyAccepted)}
              aria-describedby={
                errors.privacyAccepted ? 'privacy-error' : undefined
              }
              {...register('privacyAccepted')}
              className="mt-1 h-4 w-4 shrink-0 rounded accent-[var(--accent-primary)]"
            />
            <span>
              I acknowledge the{' '}
              <Link
                href="/privacy-policy"
                className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-primary)]"
              >
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link
                href="/disclaimer"
                className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-primary)]"
              >
                Disclaimer
              </Link>
              , and confirm that my message does not contain medical records,
              diagnoses, or emergency requests.
            </span>
          </label>
          {errors.privacyAccepted && (
            <p
              id="privacy-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700 dark:text-red-300"
            >
              {errors.privacyAccepted.message}
            </p>
          )}
        </div>

        {canSubmit && mounted && (
          <div className="pt-1">
            <HCaptcha
              ref={captchaRef}
              sitekey={hCaptchaSiteKey}
              reCaptchaCompat={false}
              theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
              onVerify={(token) => {
                setValue('hCaptchaToken', token, { shouldValidate: true });
                if (submitState.status === 'error') {
                  setSubmitState({ status: 'idle', message: null });
                }
              }}
              onExpire={() => {
                setValue('hCaptchaToken', '');
              }}
              onError={() => {
                setValue('hCaptchaToken', '');
                setSubmitState({
                  status: 'error',
                  message:
                    'Verification could not be completed. Please retry the hCaptcha check.',
                });
              }}
            />
          </div>
        )}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={!canSubmit || submitState.status === 'submitting'}
            aria-disabled={!canSubmit || submitState.status === 'submitting'}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-7 text-xs font-medium tracking-[0.03em] text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {!canSubmit && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            {submitState.status === 'submitting'
              ? 'Sending Enquiry...'
              : canSubmit
                ? 'Send General Enquiry'
                : 'Submissions Currently Offline'}
          </button>

          <p className="text-xs text-[var(--text-secondary)]">
            {canSubmit
              ? 'Protected by hCaptcha spam verification.'
              : 'Disabled until Web3Forms access key is configured.'}
          </p>
        </div>
      </form>
    </div>
  );
}
