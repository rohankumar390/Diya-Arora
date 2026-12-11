'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Info, Lock } from 'lucide-react';
import {
  APPROVED_ENQUIRY_CATEGORIES,
  ENQUIRY_CATEGORIES,
  enquirySchema,
  type EnquiryCategory,
  type EnquiryFormInput,
  type EnquiryFormValues,
} from '@/lib/validation';
import { cn } from '@/lib/utils';
import { trackPrivacySafeEvent } from '@/lib/analytics';

const RATE_LIMIT_STORAGE_KEY = 'da_enquiry_rate_v1';
const DUPLICATE_COOLDOWN_MS = 60_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60_000;
const MAX_SUBMISSIONS_PER_WINDOW = 3;
const MIN_INTERACTION_MS = 250;

const activeSubmissionLocks = new Set<string>();

function acquireSubmissionLock(key: string): boolean {
  if (activeSubmissionLocks.has(key)) return false;
  activeSubmissionLocks.add(key);
  return true;
}

function releaseSubmissionLock(key: string): void {
  activeSubmissionLocks.delete(key);
}

interface RateLimitState {
  timestamps: number[];
  lastFingerprint?: string;
  lastFingerprintAt?: number;
}

function readRateLimitState(now: number): RateLimitState {
  if (typeof window === 'undefined') return { timestamps: [] };
  try {
    const raw = window.sessionStorage.getItem(RATE_LIMIT_STORAGE_KEY);
    if (!raw) return { timestamps: [] };
    const parsed = JSON.parse(raw) as RateLimitState;
    return {
      timestamps: Array.isArray(parsed.timestamps)
        ? parsed.timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
        : [],
      lastFingerprint: parsed.lastFingerprint,
      lastFingerprintAt: parsed.lastFingerprintAt,
    };
  } catch {
    return { timestamps: [] };
  }
}

function recordSuccessfulSubmission(fingerprint: string): void {
  if (typeof window === 'undefined') return;
  try {
    const now = Date.now();
    const current = readRateLimitState(now);
    window.sessionStorage.setItem(
      RATE_LIMIT_STORAGE_KEY,
      JSON.stringify({
        timestamps: [...current.timestamps, now],
        lastFingerprint: fingerprint,
        lastFingerprintAt: now,
      })
    );
  } catch {
    // Ignore storage errors in private/restricted browser modes
  }
}

function validateSubmissionTimingAndRate(
  fingerprint: string,
  interactionStartedAt: number | null
): string | null {
  const now = Date.now();
  const rateState = readRateLimitState(now);
  if (
    rateState.lastFingerprint === fingerprint &&
    rateState.lastFingerprintAt &&
    now - rateState.lastFingerprintAt < DUPLICATE_COOLDOWN_MS
  ) {
    return 'This exact enquiry was just sent. Please wait a minute before sending again.';
  }

  if (rateState.timestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    return 'Several enquiries were sent from this session recently. Please wait a few minutes before sending another.';
  }

  if (
    interactionStartedAt === null ||
    now - interactionStartedAt < MIN_INTERACTION_MS
  ) {
    return 'Please complete the form fields directly before submitting your enquiry.';
  }

  return null;
}

function getCurrentTimestamp(): number {
  return Date.now();
}

interface EnquiryFormProps {
  isFormAvailable: boolean;
  web3FormsAccessKey: string | null;
  initialCategory?: EnquiryCategory;
  /** Optional slot reserved for future Cloudflare Turnstile challenge integration */
  challengeSlot?: ReactNode;
}

export function EnquiryForm({
  isFormAvailable,
  web3FormsAccessKey,
  initialCategory = 'General enquiry',
  challengeSlot,
}: EnquiryFormProps) {
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message: string | null;
  }>({ status: 'idle', message: null });
  const [selectedCategory, setSelectedCategory] =
    useState<EnquiryCategory>(initialCategory);
  const [interactionStartedAt, setInteractionStartedAt] = useState<
    number | null
  >(null);

  const resolvedAccessKey =
    web3FormsAccessKey ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
    null;
  const canSubmit = isFormAvailable && Boolean(resolvedAccessKey);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormInput, unknown, EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      category: initialCategory,
      message: '',
      privacyAccepted: false,
      website: '',
    },
  });

  const isDraftCategory = !APPROVED_ENQUIRY_CATEGORIES.has(selectedCategory);

  const markInteracted = () => {
    setInteractionStartedAt((prev) => prev ?? getCurrentTimestamp());
  };

  const processEnquirySubmission = async (values: EnquiryFormValues) => {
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

    const fingerprint = `${values.email.trim().toLowerCase()}|${values.category}|${values.message.trim()}`;
    const guardError = validateSubmissionTimingAndRate(
      fingerprint,
      interactionStartedAt
    );
    if (guardError) {
      setSubmitState({
        status: 'error',
        message: guardError,
      });
      return;
    }

    if (!acquireSubmissionLock(fingerprint)) {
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
          message:
            values.message ||
            'Topic enquiry submitted without additional message.',
          botcheck: false,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !data?.success) {
        setSubmitState({
          status: 'error',
          message:
            data?.message ||
            'Your enquiry could not be submitted right now. Please try again later.',
        });
        return;
      }

      // Reset form only after a confirmed successful API response
      // Emit only a privacy-safe confirmation event without form fields or mental health categories
      recordSuccessfulSubmission(fingerprint);
      trackPrivacySafeEvent('enquiry_form_submitted', {
        submission_type: 'general_enquiry',
      });
      reset();
      setInteractionStartedAt(null);
      setSelectedCategory(initialCategory);
      setSubmitState({
        status: 'success',
        message:
          'Thank you for your general enquiry. Your message has been sent.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'A network error interrupted your submission. Please try again shortly.',
      });
    } finally {
      releaseSubmissionLock(fingerprint);
    }
  };

  return (
    <div
      onFocusCapture={markInteracted}
      onInput={markInteracted}
      onChange={markInteracted}
      className="min-w-0"
    >
      {!canSubmit && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 border-l-2 border-[var(--em)] bg-[var(--bg2)] p-4 text-sm text-[var(--ink)]"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--em)]"
            aria-hidden="true"
          />
          <div>
            <p className="font-medium">
              Enquiry form submissions are not yet active
            </p>
            <p className="mt-1 text-[0.88rem] leading-relaxed text-[var(--mute)]">
              Online message delivery is disabled until the Web3Forms access key
              is configured. You may preview the form structure below while
              contact details are being finalised.
            </p>
          </div>
        </div>
      )}

      {/* Non-clinical & non-emergency advisory */}
      <div className="mb-7 border-l-2 border-[var(--accent)] bg-[var(--bg2)]/80 p-4 text-[0.82rem] leading-relaxed text-[var(--mute)] sm:text-[0.88rem]">
        <strong className="font-semibold text-[var(--ink)]">
          Important notice:
        </strong>{' '}
        This form is strictly for general enquiries, availability questions,
        educational collaborations, or networking. Please{' '}
        <strong className="font-semibold text-[var(--ink)]">
          do not include
        </strong>{' '}
        medical records, mental health diagnoses, children&rsquo;s sensitive
        personal details, or urgent/emergency requests.
      </div>

      {isDraftCategory && (
        <div
          role="note"
          className="mb-6 border-l-2 border-[var(--em)] bg-[var(--bg2)] p-3.5 text-[0.82rem] leading-relaxed text-[var(--mute)]"
        >
          <strong className="font-semibold text-[var(--ink)]">
            Draft / Pending Approval Offering:
          </strong>{' '}
          {selectedCategory} details and availability are currently pending
          confirmation with Diya Arora. Messages submitted under this category
          are treated strictly as general availability enquiries without
          clinical intake or guaranteed scheduling.
        </div>
      )}

      {submitState.status === 'success' && submitState.message && (
        <div
          role="status"
          className="mb-7 flex items-start gap-3 border-l-2 border-[var(--accent)] bg-[var(--bg2)] p-4 text-sm text-[var(--ink)]"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <p>{submitState.message}</p>
        </div>
      )}

      {submitState.status === 'error' && submitState.message && (
        <div
          role="alert"
          className="mb-7 flex items-start gap-3 border-l-2 border-red-700 bg-red-50 p-4 text-sm text-red-900 dark:border-red-400 dark:bg-red-950/40 dark:text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{submitState.message}</p>
        </div>
      )}

      <form
        onSubmit={handleSubmit(processEnquirySubmission)}
        noValidate
        className="grid gap-[1.4rem]"
      >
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

        <div className="grid gap-[1.4rem] sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="block text-[0.78rem] font-semibold tracking-[0.12em] text-[var(--mute)] uppercase"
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
                'w-full rounded-none border-0 border-b bg-transparent px-0 py-[0.7rem] text-[1.05rem] text-[var(--ink)] transition-[border-color,box-shadow] duration-300 placeholder:text-[var(--mute)]/70 focus:outline-none',
                errors.fullName
                  ? 'border-red-700 focus:border-red-700 dark:border-red-400'
                  : 'border-[var(--ink)] focus:border-[var(--em)] focus:shadow-[0_1px_0_var(--em)]'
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
              className="block text-[0.78rem] font-semibold tracking-[0.12em] text-[var(--mute)] uppercase"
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
                'w-full rounded-none border-0 border-b bg-transparent px-0 py-[0.7rem] text-[1.05rem] text-[var(--ink)] transition-[border-color,box-shadow] duration-300 placeholder:text-[var(--mute)]/70 focus:outline-none',
                errors.email
                  ? 'border-red-700 focus:border-red-700 dark:border-red-400'
                  : 'border-[var(--ink)] focus:border-[var(--em)] focus:shadow-[0_1px_0_var(--em)]'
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

        <div className="grid gap-[1.4rem] sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="block text-[0.78rem] font-semibold tracking-[0.12em] text-[var(--mute)] uppercase"
            >
              Phone Number{' '}
              <span className="font-normal tracking-normal normal-case">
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
                'w-full rounded-none border-0 border-b bg-transparent px-0 py-[0.7rem] text-[1.05rem] text-[var(--ink)] transition-[border-color,box-shadow] duration-300 placeholder:text-[var(--mute)]/70 focus:outline-none',
                errors.phone
                  ? 'border-red-700 focus:border-red-700 dark:border-red-400'
                  : 'border-[var(--ink)] focus:border-[var(--em)] focus:shadow-[0_1px_0_var(--em)]'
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
              className="block text-[0.78rem] font-semibold tracking-[0.12em] text-[var(--mute)] uppercase"
            >
              Service / Enquiry Topic <span aria-hidden="true">*</span>
            </label>
            <select
              id="category"
              aria-required="true"
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'category-error' : undefined}
              {...register('category', {
                onChange: (event: React.ChangeEvent<HTMLSelectElement>) => {
                  setSelectedCategory(event.target.value as EnquiryCategory);
                },
              })}
              className="w-full rounded-none border-0 border-b border-[var(--ink)] bg-[var(--bg)] px-0 py-[0.7rem] text-[1.05rem] text-[var(--ink)] transition-[border-color,box-shadow] duration-300 focus:border-[var(--em)] focus:shadow-[0_1px_0_var(--em)] focus:outline-none"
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
            className="block text-[0.78rem] font-semibold tracking-[0.12em] text-[var(--mute)] uppercase"
          >
            General Message{' '}
            <span className="font-normal tracking-normal normal-case">
              (Optional)
            </span>
          </label>
          <textarea
            id="message"
            rows={4}
            maxLength={2000}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'message-error message-hint' : 'message-hint'
            }
            {...register('message')}
            className={cn(
              'w-full rounded-none border-0 border-b bg-transparent px-0 py-[0.7rem] text-[1.05rem] text-[var(--ink)] transition-[border-color,box-shadow] duration-300 placeholder:text-[var(--mute)]/70 focus:outline-none',
              errors.message
                ? 'border-red-700 focus:border-red-700 dark:border-red-400'
                : 'border-[var(--ink)] focus:border-[var(--em)] focus:shadow-[0_1px_0_var(--em)]'
            )}
            placeholder="Share a brief general note if helpful — optional..."
          />
          <p
            id="message-hint"
            className="mt-1.5 text-[0.8rem] text-[var(--mute)]"
          >
            Optional (10&ndash;2,000 characters if filled). Keep enquiries
            general and non-clinical.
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
          <label className="flex cursor-pointer items-start gap-3 text-[0.82rem] leading-relaxed text-[var(--mute)]">
            <input
              type="checkbox"
              aria-required="true"
              aria-invalid={Boolean(errors.privacyAccepted)}
              aria-describedby={
                errors.privacyAccepted ? 'privacy-error' : undefined
              }
              {...register('privacyAccepted')}
              className="mt-1 h-4 w-4 shrink-0 rounded-none accent-[var(--accent)]"
            />
            <span>
              I acknowledge the{' '}
              <Link
                href="/privacy-policy"
                className="underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--ink)]"
              >
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link
                href="/disclaimer"
                className="underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--ink)]"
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

        {challengeSlot && (
          <div className="max-w-full min-w-0 overflow-hidden pt-1">
            {challengeSlot}
          </div>
        )}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={!canSubmit || submitState.status === 'submitting'}
            aria-disabled={!canSubmit || submitState.status === 'submitting'}
            className="editorial-btn disabled:cursor-not-allowed disabled:opacity-50"
          >
            {!canSubmit && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>
              {submitState.status === 'submitting'
                ? 'Sending Enquiry...'
                : canSubmit
                  ? 'Send message'
                  : 'Submissions Currently Offline'}
            </span>
          </button>

          <p className="text-[0.8rem] text-[var(--mute)]">
            {canSubmit
              ? 'Protected by anti-spam and duplicate-submission safeguards.'
              : 'Disabled until Web3Forms access key is configured.'}
          </p>
        </div>
      </form>
    </div>
  );
}
