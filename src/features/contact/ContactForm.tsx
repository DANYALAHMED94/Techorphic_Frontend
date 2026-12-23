/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import type React from 'react';
import Link from 'next/link';
import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useRef } from 'react';
import { submitAuditRequest } from '@/lib/api';
import { toast, ToastContainer } from 'react-toastify';

// Reusable Selectable Button Component
interface SelectableButtonProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  index: number;
  isInView: boolean;
}

const SelectableButton: React.FC<SelectableButtonProps> = ({
  label,
  isSelected,
  onClick,
  index,
  isInView,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{
        scale: 1.05,
        y: -2,
        rotateX: -3,
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
        transition: { duration: 0.15 }, // Much faster
      }}
      whileTap={{
        scale: 0.95,
        y: 0,
        transition: { duration: 0.05 }, // Instant response
      }}
    >
      <Button
        type="button"
        onClick={onClick}
        className={cn(
          'px-6 py-2 rounded-md text-lg cursor-pointer font-medium transition-all duration-150 relative overflow-hidden transform-gpu', // Faster transitions and GPU acceleration
          isSelected
            ? 'bg-[#00A77B] text-white shadow-lg shadow-[#00A77B]/30 border-2 border-[#00A77B]'
            : 'bg-black text-white hover:bg-gray-800 border-2 border-transparent hover:border-[#33E2B4]/50',
        )}
        aria-pressed={isSelected}
      >
        {/* Enhanced hover glow effect with pulse */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#00A77B]/30 to-[#33E2B4]/30 opacity-0"
          whileHover={{
            opacity: [0, 1, 0.8, 1],
            scale: [1, 1.02, 1],
            transition: { duration: 0.3, times: [0, 0.5, 0.8, 1] },
          }}
        />
        <span className="relative z-10">{label}</span>
      </Button>
    </motion.div>
  );
};

// Enhanced Animated Input Component with Cool Left-to-Right Entrance
interface AnimatedInputProps {
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  index: number;
  rows?: number;
  isInView: boolean;
  id: string;
  autoComplete?: string;
  required?: boolean;
  error?: string;
}

const AnimatedInput: React.FC<AnimatedInputProps> = ({
  label,
  type,
  value,
  onChange,
  index,
  rows,
  isInView,
  id,
  autoComplete,
  required,
  error,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const text = required ? `${label} *` : label;

  const InputComponent = rows ? motion.textarea : motion.input;

  return (
    <div>
      <motion.div
        className="relative overflow-hidden"
        initial={{
          opacity: 0,
          x: -100,
          scale: 0.8,
          rotateY: -15,
        }}
        animate={
          isInView
            ? {
                opacity: 1,
                x: 0,
                scale: 1,
                rotateY: 0,
              }
            : {
                opacity: 0,
                x: -100,
                scale: 0.8,
                rotateY: -15,
              }
        }
        transition={{
          delay: index * 0.05,
          duration: 0.8,
          ease: [0.25, 0.46, 0.45, 0.94],
          type: 'spring',
          stiffness: 100,
          damping: 15,
        }}
        whileHover={{
          scale: 1.02,
          transition: { duration: 0.2 },
        }}
      >
        {/* Background highlight effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#00A77B]/5 to-[#33E2B4]/5 rounded-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isFocused ? 1 : 0, scale: isFocused ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
        />

        <label htmlFor={id} className="sr-only">
          {text}
        </label>

        <InputComponent
          id={id}
          name={id}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          type={type}
          value={value}
          onChange={(e: any) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={text}
          rows={rows}
          className="w-full bg-transparent border-b border-gray-300 py-4 px-2 text-lg text-black placeholder-[#404040] focus:outline-none focus:border-transparent resize-none relative z-10 transition-all duration-300"
          whileFocus={{}}
          transition={{ duration: 0.2 }}
        />

        {/* Main animated drawing line effect */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#00A77B] via-[#33E2B4] to-[#00A77B] shadow-sm"
          initial={{
            width: 0,
            opacity: 0,
            boxShadow: '0 0 0px rgba(0, 167, 123, 0)',
          }}
          animate={{
            width: isFocused || value ? '100%' : 0,
            opacity: isFocused || value ? 1 : 0,
            boxShadow:
              isFocused || value
                ? '0 0 12px rgba(0, 167, 123, 0.5)'
                : '0 0 0px rgba(0, 167, 123, 0)',
          }}
          transition={{
            width: { duration: 0.7, ease: 'easeInOut' },
            opacity: { duration: 0.3 },
            boxShadow: { duration: 0.4 },
          }}
        />

        {/* Enhanced glow effect */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-[#33E2B4] to-transparent blur-sm"
          initial={{
            width: 0,
            opacity: 0,
          }}
          animate={{
            width: isFocused ? '100%' : value ? '100%' : 0,
            opacity: isFocused ? 0.8 : value ? 0.4 : 0,
          }}
          transition={{
            duration: 0.7,
            ease: 'easeInOut',
            delay: isFocused ? 0.1 : 0,
          }}
        />

        {/* Animated traveling dot */}
        {(isFocused || value) && (
          <motion.div
            className="absolute bottom-0 w-2 h-2 bg-[#33E2B4] rounded-full shadow-lg"
            initial={{ left: 0, opacity: 0, scale: 0 }}
            animate={{
              left: '100%',
              opacity: isFocused ? 1 : 0,
              scale: isFocused ? 1 : 0,
            }}
            transition={{
              left: { duration: 0.7, ease: 'easeInOut' },
              opacity: { duration: 0.2 },
              scale: { duration: 0.2 },
            }}
            style={{ transform: 'translateX(-50%)' }}
          />
        )}
      </motion.div>
      {error && (
        <p id={`${id}-error`} className="mt-2 px-2 text-base text-red-700">
          {error}
        </p>
      )}
    </div>
  );
};

type FieldId = 'name' | 'email' | 'message';

function validate(values: Record<FieldId, string>): Partial<Record<FieldId, string>> {
  const errors: Partial<Record<FieldId, string>> = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Please enter an email address we can reply to, like name@company.com.';
  if (!values.message.trim()) errors.message = 'Please tell us what you want to build.';
  return errors;
}

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [timeline, setTimeline] = useState('');
  const [howHear, setHowHear] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldId, string>>>({});

  const clearError = (id: FieldId) => setErrors((prev) => ({ ...prev, [id]: undefined }));

  const serviceOptions = ['Website', 'Mobile App', 'Web App', 'SEO', 'Other'];
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const budgetOptions = ['$5K-$10K', '$10K-$25K', '$25K-$50K', '$50K+', 'Not Sure'];
  const [selectedBudget, setSelectedBudget] = useState<string[]>([]);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleServiceToggle = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service],
    );
  };

  const handleBudgetToggle = (budget: string) => {
    setSelectedBudget((prev) =>
      prev.includes(budget) ? prev.filter((b) => b !== budget) : [...prev, budget],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;

    const found = validate({ name, email, message });
    setErrors(found);
    const firstInvalid = (['name', 'email', 'message'] as const).find((id) => found[id]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }
    setIsSubmitting(true);

    // Prepare form data
    const honeypot = form.elements.namedItem('website') as HTMLInputElement | null;
    const formData = {
      website: honeypot?.value ?? '',
      name,
      email,
      company,
      timeline,
      howHear,
      message,
      selectedServices,
      selectedBudget,
    };

    try {
      // Submit to Strapi
      await submitAuditRequest(formData);

      // Reset form
      setName('');
      setEmail('');
      setCompany('');
      setTimeline('');
      setHowHear('');
      setMessage('');
      setSelectedServices([]);
      setSelectedBudget([]);

      toast.success("Form submitted successfully! We'll be in touch soon.", {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } catch (error) {
      console.error('Submission error:', error);
      toast.error(
        error instanceof Error
          ? error.message
          : 'There was an error submitting your form. Please try again.',
        {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        },
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputFields = [
    {
      id: 'name',
      label: 'Your Name',
      type: 'text',
      value: name,
      onChange: (value: string) => {
        setName(value);
        clearError('name');
      },
      autoComplete: 'name',
      required: true,
      error: errors.name,
    },
    {
      id: 'email',
      label: 'Work Email',
      type: 'email',
      value: email,
      onChange: (value: string) => {
        setEmail(value);
        clearError('email');
      },
      autoComplete: 'email',
      required: true,
      error: errors.email,
    },
    {
      id: 'company',
      label: 'Company Name',
      type: 'text',
      value: company,
      onChange: setCompany,
      autoComplete: 'organization',
    },
    {
      id: 'timeline',
      label: 'When do you want to start?',
      type: 'text',
      value: timeline,
      onChange: setTimeline,
    },
    {
      id: 'how-hear',
      label: 'How did you hear about us?',
      type: 'text',
      value: howHear,
      onChange: setHowHear,
    },
  ];

  return (
    <motion.div
      ref={ref}
      className="min-h-screen w-full flex flex-col items-center py-16 px-4"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Header Section */}
      <motion.div
        className="max-w-7xl w-full text-center mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -50 }}
        transition={{ duration: 0.8, delay: 0 }}
      >
        <motion.h1
          className="text-4xl md:text-5xl  font-display font-extrabold mb-4 uppercase tracking-widest text-black"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          Get a Free Audit
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl mb-8 text-black"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Got an idea? Not sure where to start?
        </motion.p>

        <motion.p
          className="text-lg md:text-2xl font-[400] text-left leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          At Techorphic, an experienced IT software development company, we help businesses like
          yours figure out what&apos;s next, whether you&apos;re launching something new or just
          need a second opinion.
        </motion.p>
      </motion.div>

      {/* Form Section */}
      <motion.form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-7xl space-y-8"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        {/* Spam trap: hidden from people, filled in by bots */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        {/* Input Fields with enhanced staggered animation */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {inputFields.map((field, index) => (
            <AnimatedInput key={field.id} {...field} index={index} isInView={isInView} />
          ))}
        </motion.div>

        {/* Interested Services with enhanced entrance */}
        <motion.div
          initial={{ opacity: 0, x: -80, rotateX: -10 }}
          animate={
            isInView ? { opacity: 1, x: 0, rotateX: 0 } : { opacity: 0, x: -80, rotateX: -10 }
          }
          transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
        >
          <motion.p
            className="text-lg text-black mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            Interested Services
          </motion.p>
          <div className="flex flex-wrap gap-4">
            {serviceOptions.map((service, index) => (
              <SelectableButton
                key={service}
                label={service}
                isSelected={selectedServices.includes(service)}
                onClick={() => handleServiceToggle(service)}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </motion.div>

        {/* Budget with enhanced entrance */}
        <motion.div
          initial={{ opacity: 0, x: -80, rotateX: -10 }}
          animate={
            isInView ? { opacity: 1, x: 0, rotateX: 0 } : { opacity: 0, x: -80, rotateX: -10 }
          }
          transition={{ delay: 0.25, duration: 0.8, ease: 'easeOut' }}
        >
          <motion.p
            className="text-lg text-black mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.25, duration: 0.4 }}
          >
            Budget
          </motion.p>
          <div className="flex flex-wrap gap-4">
            {budgetOptions.map((budget, index) => (
              <SelectableButton
                key={budget}
                label={budget}
                isSelected={selectedBudget.includes(budget)}
                onClick={() => handleBudgetToggle(budget)}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </motion.div>

        {/* Your Message with enhanced entrance */}
        <motion.div
          initial={{ opacity: 0, x: -100, scale: 0.8 }}
          animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -100, scale: 0.8 }}
          transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
        >
          <AnimatedInput
            id="message"
            label="What do you want to build?"
            required
            error={errors.message}
            type="text"
            value={message}
            onChange={(value) => {
              setMessage(value);
              clearError('message');
            }}
            index={6}
            rows={4}
            isInView={isInView}
          />
        </motion.div>

        <p className="text-base text-[#404040]">
          We only use these details to reply to you. Read our{' '}
          <Link href="/privacy" className="underline">
            privacy policy
          </Link>
          .
        </p>

        {/* Submit Button with enhanced entrance */}
        <motion.div
          className="pt-4"
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.8 }}
          transition={{ delay: 0.3, duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          <motion.div
            whileHover={{
              scale: 1.02,
              y: -1,
            }}
            whileTap={{
              scale: 0.98,
              transition: { duration: 0.05 },
            }}
            transition={{ duration: 0.15 }}
          >
            <Button
              type="submit"
              className="bg-[#33E2B4] text-black px-8 py-3 rounded-md text-xl font-semibold hover:bg-emerald-400 transition-colors duration-200 shadow-lg hover:shadow-xl relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="relative z-10 flex items-center gap-2">
                  <motion.div
                    className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
                  />
                  Submitting...
                </span>
              ) : (
                <span className="relative z-10">Let&apos;s Connect</span>
              )}
            </Button>
          </motion.div>
        </motion.div>
      </motion.form>
      <ToastContainer />
    </motion.div>
  );
}
