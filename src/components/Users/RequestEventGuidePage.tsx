import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  BookOpen,
  Calendar,
  Clock,
  Users,
  FileText,
  Upload,
  Building2,
  Package,
  CheckCircle2,
  Phone,
  Mail,
  Eye,
  AlertTriangle,
  Lightbulb,
  CalendarClock,
  CalendarDays,
  MapPin,
  Wand2,
  Crown,
  ChevronLeft,
  ChevronRight,
  Send,
  Paperclip,
  CheckSquare,
  Timer,
  ShieldCheck,
  XCircle,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';

type Tone = 'blue' | 'green' | 'violet' | 'amber' | 'rose' | 'cyan' | 'slate' | 'emerald';

interface GuideItem {
  icon: LucideIcon;
  tone: Tone;
  title: string;
  desc: string;
}

interface Callout {
  kind: 'tip' | 'warning';
  text: string;
}

interface GuideStep {
  number: number;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  tone: Tone;
  items: GuideItem[];
  callouts?: Callout[];
}

// Tailwind classes must be written out in full so they are not purged.
const TONES: Record<Tone, { tile: string; text: string; ring: string }> = {
  blue: { tile: 'bg-blue-50', text: 'text-blue-600', ring: 'ring-blue-100' },
  green: { tile: 'bg-green-50', text: 'text-green-600', ring: 'ring-green-100' },
  violet: { tile: 'bg-violet-50', text: 'text-violet-600', ring: 'ring-violet-100' },
  amber: { tile: 'bg-amber-50', text: 'text-amber-600', ring: 'ring-amber-100' },
  rose: { tile: 'bg-rose-50', text: 'text-rose-600', ring: 'ring-rose-100' },
  cyan: { tile: 'bg-cyan-50', text: 'text-cyan-600', ring: 'ring-cyan-100' },
  slate: { tile: 'bg-slate-100', text: 'text-slate-600', ring: 'ring-slate-200' },
  emerald: { tile: 'bg-emerald-50', text: 'text-emerald-600', ring: 'ring-emerald-100' },
};

const steps: GuideStep[] = [
  {
    number: 1,
    title: 'Event Details',
    subtitle: 'Pick your event type, find a venue, and fill in the basics.',
    icon: FileText,
    tone: 'blue',
    items: [
      {
        icon: Timer,
        tone: 'green',
        title: 'Simple Meeting',
        desc: 'For small meetings. Attachments are only needed when the Governor attends, and you can tick "No departments needed" if you do not need any support.',
      },
      {
        icon: Clock,
        tone: 'blue',
        title: 'Simple Event',
        desc: 'Submit at least 7 days before the event date. Best for smaller, less complicated events.',
      },
      {
        icon: CalendarClock,
        tone: 'violet',
        title: 'Complex Event',
        desc: 'Submit at least 30 days before the event date. Use this when many people, departments, or resources are involved.',
      },
      {
        icon: Wand2,
        tone: 'violet',
        title: 'Find a Venue',
        desc: 'After choosing an event type, the Find a Venue window opens. Enter your number of participants and dates, then click "Find Suitable Venues" to see which rooms fit and are free.',
      },
      {
        icon: Users,
        tone: 'cyan',
        title: 'Not sure how many participants to enter?',
        desc: 'Click "View room capacities" under the Participants box to see every room and how many people it can hold. Use it as a guide for the number to type.',
      },
      {
        icon: MapPin,
        tone: 'rose',
        title: 'Location',
        desc: 'Choose one of the suggested venues, or switch to manual entry and type the venue yourself, for example "Bataan People\'s Center".',
      },
      {
        icon: FileText,
        tone: 'slate',
        title: 'Title, Requestor & Description',
        desc: 'Give your event a clear title, enter your full name as requestor, and describe the purpose and activities of the event.',
      },
      {
        icon: Users,
        tone: 'cyan',
        title: 'Participants, VIP & VVIP',
        desc: 'Enter the total number of attendees. VIP are local special guests; VVIP are foreign or international guests.',
      },
      {
        icon: Crown,
        tone: 'amber',
        title: 'w/o Governor switch',
        desc: 'Leave it OFF if the Governor will attend. You will then be required to upload an Event Briefer and a Program. Turn it ON if the Governor is not attending.',
      },
      {
        icon: Eye,
        tone: 'violet',
        title: 'View Template',
        desc: 'No Briefer or Program yet? Open the template, which is pre-filled with the details you entered, and use it as your guide.',
      },
    ],
    callouts: [
      {
        kind: 'warning',
        text: 'The calendar blocks dates that do not meet the lead time of your event type. Choose the type first, then pick your dates.',
      },
    ],
  },
  {
    number: 2,
    title: 'Attachments',
    subtitle: 'Upload the documents that support your request.',
    icon: Paperclip,
    tone: 'green',
    items: [
      {
        icon: Upload,
        tone: 'green',
        title: 'Supporting Files',
        desc: 'Upload letters, proposals, photos, or any file that supports your request (PDF, DOC, DOCX, JPG, PNG and more). You can upload more than one file.',
      },
      {
        icon: Crown,
        tone: 'amber',
        title: 'Governor attending?',
        desc: 'Your Event Briefer and Program must be included. They help the Governor\'s office prepare.',
      },
    ],
    callouts: [
      {
        kind: 'tip',
        text: 'Simple Meetings only need attachments when the Governor attends. Simple and Complex events always need at least one attachment.',
      },
    ],
  },
  {
    number: 3,
    title: 'Tag Departments',
    subtitle: 'Choose which offices will help with your event.',
    icon: Building2,
    tone: 'amber',
    items: [
      {
        icon: Building2,
        tone: 'blue',
        title: 'Select Departments',
        desc: 'Click every department you need support from, such as PGSO (Provincial General Services Office), PEO (Provincial Engineering Office) or PITO (Provincial Information Technology Office). You can select several.',
      },
      {
        icon: Package,
        tone: 'green',
        title: 'Which one do I pick?',
        desc: 'Chairs, tables, sound system or stage? Pick PGSO. Projector or technical support? Pick PITO. Choose every office that can help your event succeed.',
      },
      {
        icon: MapPin,
        tone: 'rose',
        title: 'Custom location (outside PGB)',
        desc: 'If your venue is outside the Provincial Government buildings, contact PGSO directly for anything you need there.',
      },
    ],
  },
  {
    number: 4,
    title: 'Requirements',
    subtitle: 'Pick the items and quantities you need from each department.',
    icon: CheckSquare,
    tone: 'rose',
    items: [
      {
        icon: CheckCircle2,
        tone: 'green',
        title: 'Requirements window',
        desc: 'After tagging a department, a window shows the materials and equipment available for your event date, like chairs, tables and microphones.',
      },
      {
        icon: Package,
        tone: 'blue',
        title: 'Select items and quantities',
        desc: 'Tick what you need and enter how many, for example 50 chairs, 10 tables, 2 microphones. Quantities are what the department will prepare.',
      },
      {
        icon: AlertTriangle,
        tone: 'amber',
        title: 'The window is empty?',
        desc: 'The department has not listed materials for that date yet. Call or visit that office directly so they can help you manually.',
      },
    ],
  },
  {
    number: 5,
    title: 'Schedule',
    subtitle: 'Set your dates and times, and add your contact details.',
    icon: Calendar,
    tone: 'cyan',
    items: [
      {
        icon: Calendar,
        tone: 'blue',
        title: 'Start and end date & time',
        desc: 'Choose when the event begins and finishes, for example 9:00 AM to 5:00 PM on the same day. Dates that break the lead time are disabled.',
      },
      {
        icon: CalendarDays,
        tone: 'violet',
        title: 'Multi-day events',
        desc: 'Add the extra days of your event. Each day can have its own times and its own requirements.',
      },
      {
        icon: Phone,
        tone: 'green',
        title: 'Contact number',
        desc: 'An active 11-digit mobile number starting with 09, for example 09XXXXXXXXX. Admins use it for follow-ups and confirmations.',
      },
      {
        icon: Mail,
        tone: 'rose',
        title: 'Email address',
        desc: 'A valid email address. Tagged departments will use it to reach you.',
      },
    ],
  },
  {
    number: 6,
    title: 'Ready to Submit',
    subtitle: 'Review everything, then send your request.',
    icon: Send,
    tone: 'violet',
    items: [
      {
        icon: Eye,
        tone: 'violet',
        title: 'Review your request',
        desc: 'A summary shows everything you entered: details, attachments, departments, requirements, schedule and contact information. Read it carefully.',
      },
      {
        icon: CheckCircle2,
        tone: 'blue',
        title: 'Fix anything wrong',
        desc: 'Spot a mistake? Go back to that step and correct it before submitting.',
      },
      {
        icon: Send,
        tone: 'green',
        title: 'Click Submit',
        desc: 'Your request is sent to the admin team and recorded in the system.',
      },
      {
        icon: Timer,
        tone: 'amber',
        title: 'Read the reminder',
        desc: 'After submitting, an important reminder appears for 15 seconds. Please read it. It explains the next step, which is confirming your event (see Step 7).',
      },
    ],
    callouts: [
      {
        kind: 'warning',
        text: 'The Submit button stays locked while required items are missing. The "Cannot submit yet" box lists exactly what is left.',
      },
    ],
  },
  {
    number: 7,
    title: 'After Submitting: Confirm Your Event',
    subtitle: 'Tell us your event is still happening. This keeps your booking.',
    icon: ShieldCheck,
    tone: 'emerald',
    items: [
      {
        icon: MessageCircle,
        tone: 'blue',
        title: 'Coordinate with the PMO',
        desc: 'Talk with the PMO and confirm whether your event will push through, at least 5 to 7 days before the event date.',
      },
      {
        icon: CheckCircle2,
        tone: 'emerald',
        title: 'Click "Proceed with Event"',
        desc: 'Open the My Events page and click the green "Proceed with Event" button on your event. Events waiting for your confirmation have a light amber card so they are easy to spot.',
      },
      {
        icon: XCircle,
        tone: 'rose',
        title: 'No longer happening? Cancel it',
        desc: 'If the event will not take place, cancel it from the event\'s menu in My Events so the venue and resources are freed up for others.',
      },
      {
        icon: ShieldCheck,
        tone: 'violet',
        title: 'Only the Admin approves',
        desc: 'Clicking Proceed tells the Admin you still intend to hold the event. It does not approve it. The Admin reviews your request and makes the final decision.',
      },
    ],
    callouts: [
      {
        kind: 'warning',
        text: 'If you do not confirm, the system automatically cancels your event 1 day before its scheduled date. This applies to events submitted from December 2, 2026 onward.',
      },
    ],
  },
];

const RequestEventGuidePage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const step = steps[currentStep];
  const StepIcon = step.icon;
  const stepTone = TONES[step.tone];
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white p-4 md:p-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-900 text-white shadow-sm">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
                How to Request an Event
              </h1>
              <p className="text-sm text-gray-500">A quick walkthrough from start to confirmation</p>
            </div>
          </div>
          <div className="w-full sm:w-56">
            <div className="mb-1.5 flex justify-between text-xs font-medium text-gray-500">
              <span>Step {currentStep + 1} of {steps.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-200">
              <motion.div
                className="h-full rounded-full bg-gray-900"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Stepper */}
          <nav className="lg:sticky lg:top-6 lg:self-start">
            <ol className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
              {steps.map((s, i) => {
                const active = i === currentStep;
                const done = i < currentStep;
                const SIcon = s.icon;
                return (
                  <li key={s.number} className="shrink-0">
                    <button
                      onClick={() => setCurrentStep(i)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-white shadow-sm ring-1 ring-gray-200'
                          : 'hover:bg-white/70'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                          active
                            ? 'bg-gray-900 text-white'
                            : done
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {done ? <CheckCircle2 className="h-4 w-4" /> : s.number}
                      </span>
                      <span className="hidden min-w-0 items-center gap-2 lg:flex">
                        <SIcon className={`h-4 w-4 shrink-0 ${active ? 'text-gray-900' : 'text-gray-400'}`} />
                        <span className={`truncate text-sm ${active ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>
                          {s.title.split(':')[0]}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Content */}
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm md:p-8"
              >
                {/* Step hero */}
                <div className="flex items-start gap-4">
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ring-1 ${stepTone.tile} ${stepTone.ring}`}>
                    <StepIcon className={`h-7 w-7 ${stepTone.text}`} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Step {step.number}
                    </p>
                    <h2 className="text-xl font-bold text-gray-900 md:text-2xl">{step.title}</h2>
                    <p className="mt-1 text-sm text-gray-500">{step.subtitle}</p>
                  </div>
                </div>

                {/* Callouts */}
                {step.callouts?.map((c, i) => (
                  <div
                    key={i}
                    className={`mt-6 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                      c.kind === 'warning'
                        ? 'border-amber-200 bg-amber-50 text-amber-900'
                        : 'border-blue-200 bg-blue-50 text-blue-900'
                    }`}
                  >
                    {c.kind === 'warning' ? (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    ) : (
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    )}
                    <p className="leading-relaxed">{c.text}</p>
                  </div>
                ))}

                {/* Items */}
                <div className="mt-6 grid gap-3 md:grid-cols-2">
                  {step.items.map((item, i) => {
                    const ItemIcon = item.icon;
                    const t = TONES[item.tone];
                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="flex gap-3 rounded-2xl border border-gray-100 bg-gray-50/60 p-4"
                      >
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${t.tile}`}>
                          <ItemIcon className={`h-4 w-4 ${t.text}`} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.desc}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Navigation */}
                <div className="mt-8 flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
                    disabled={currentStep === 0}
                    className="gap-2 rounded-full"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <Button
                    onClick={() => setCurrentStep((s) => Math.min(steps.length - 1, s + 1))}
                    disabled={currentStep === steps.length - 1}
                    className="gap-2 rounded-full"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Help */}
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 text-sm shadow-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50">
                <MessageCircle className="h-4 w-4 text-amber-600" />
              </div>
              <p className="text-gray-600">
                <span className="font-semibold text-gray-900">Need help?</span> Contact the{' '}
                <strong>Event Committee Admin</strong> and they will guide you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestEventGuidePage;
