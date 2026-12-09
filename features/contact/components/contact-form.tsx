'use client';

import { useState } from 'react';
import { H5 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Textarea } from '@/shared/components/ui/textarea';

interface FormData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'نام و نام خانوادگی الزامی است';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'ایمیل الزامی است';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'فرمت ایمیل معتبر نیست';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'موضوع الزامی است';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'پیام الزامی است';
    } else if (formData.message.length > 2000) {
      newErrors.message = 'پیام نباید بیشتر از ۲۰۰۰ کاراکتر باشد';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In real app, you would call your API here
    // const response = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });

    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ fullName: '', email: '', subject: '', message: '' });
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const maxLength = 2000;
  const remainingChars = maxLength - formData.message.length;

  return (
    <section className="mx-auto max-w-6xl py-6">
      <div className="bg-white rounded-2xl border border-neutral-4 p-6">
        <div className="mb-6">
          <H5 className="text-neutral-13 text-right mb-4">فرم ارتباط با ما</H5>
          <div className="h-px bg-neutral-4 rounded-sm" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="fullName" className="sr-only">
              نام و نام خانوادگی
            </label>
            <Input
              id="fullName"
              type="text"
              placeholder="نام و نام خانوادگی"
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              className={`w-full ${errors.fullName ? 'border-destructive' : ''}`}
              aria-invalid={errors.fullName ? 'true' : 'false'}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.fullName && (
              <p
                id="fullName-error"
                className="mt-1 text-sm text-destructive text-right"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="sr-only">
              ایمیل
            </label>
            <Input
              id="email"
              type="email"
              placeholder="ایمیل"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={`w-full ${errors.email ? 'border-destructive' : ''}`}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.email && (
              <p
                id="email-error"
                className="mt-1 text-sm text-destructive text-right"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="subject" className="sr-only">
              موضوع
            </label>
            <Input
              id="subject"
              type="text"
              placeholder="موضوع"
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              className={`w-full ${errors.subject ? 'border-destructive' : ''}`}
              aria-invalid={errors.subject ? 'true' : 'false'}
              aria-describedby={errors.subject ? 'subject-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.subject && (
              <p
                id="subject-error"
                className="mt-1 text-sm text-destructive text-right"
              >
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="sr-only">
              پیام
            </label>
            <Textarea
              id="message"
              placeholder="پیام شما..."
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              className={`w-full ${errors.message ? 'border-destructive' : ''}`}
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={
                errors.message ? 'message-error' : 'message-hint'
              }
              rows={6}
              disabled={isSubmitting}
            />
            <div className="flex justify-between items-center mt-1">
              {errors.message ? (
                <p id="message-error" className="text-sm text-destructive">
                  {errors.message}
                </p>
              ) : (
                <p id="message-hint" className="text-xs text-neutral-9">
                  {remainingChars} / {maxLength} کاراکتر
                </p>
              )}
            </div>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'در حال ارسال...' : 'ارسال'}
          </Button>

          {submitStatus === 'success' && (
            <div className="p-4 bg-success-tint-1 rounded-lg text-right">
              <p className="text-success-shade-2">
                پیام شما با موفقیت ارسال شد. ما در اسرع وقت پاسخ خواهیم داد.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
