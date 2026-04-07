import Link from "next/link";
import { ArrowRight, BadgeDollarSign, FileOutput, ShieldCheck, Smartphone, CheckCircle2 } from "lucide-react";
import { redirect } from "next/navigation";

import { InvoiceDocument } from "@/components/invoices/invoice-document";
import { getOptionalSession } from "@/lib/auth";
import { ensureOrganizationContextForUser } from "@/lib/data";
import type { InvoiceFormState } from "@/types/domain";

const highlights = [
  {
    title: "Canadian-ready invoicing",
    copy: "Manual GST/HST/PST-style tax rows, CAD or USD per invoice, and business profile snapshots.",
    icon: BadgeDollarSign,
  },
  {
    title: "Fast mobile workflow",
    copy: "Edit and preview side-by-side on larger screens, or switch seamlessly on smaller devices.",
    icon: Smartphone,
  },
  {
    title: "Private by default",
    copy: "Supabase auth, RLS-protected data, and reliable, lightweight hosting.",
    icon: ShieldCheck,
  },
  {
    title: "Print and PDF ready",
    copy: "Generate polished invoices directly in the browser with reliable print styling.",
    icon: FileOutput,
  },
];

const landingInvoice: InvoiceFormState = {
  status: "issued",
  currencyCode: "CAD",
  issueDate: "2026-04-07",
  dueDate: "2026-04-21",
  projectReference: "",
  billTo: {
    name: "North Star Retailers",
    attention: "Sarah Jenkins",
    address1: "456 Jasper Ave",
    city: "Edmonton",
    province: "Alberta",
    postalCode: "T5J 1Z1",
    country: "Canada",
  },
  companySnapshot: {
    companyName: "Maple Leaf Creative Solutions Inc.",
    email: "fazeraginder@gmail.com",
    phone: "2261231234",
    address1: "123 Commerce Street",
    address2: "Suite 400",
    city: "Toronto",
    province: "Ontario",
    postalCode: "M5V 2L7",
    country: "Canada",
    businessNumber: "123456789",
    taxRegistrations: [
      {
        id: "tax-gst",
        label: "GST/HST",
        number: "12345 6789 RT0001",
      },
    ],
  },
  invoiceNumber: "INV-2026-016",
  lineItems: [
    {
      id: "item-1",
      description: "Web Design - Initial Mockups",
      quantity: 10,
      unitPrice: 120,
    },
    {
      id: "item-2",
      description: "Monthly Hosting Fee (Cloud)",
      quantity: 1,
      unitPrice: 50,
    },
    {
      id: "item-3",
      description: "Strategic Consulting",
      quantity: 2,
      unitPrice: 200,
    },
  ],
  taxLines: [
    {
      id: "tax-1",
      label: "HST",
      rate: 13,
    },
  ],
  paymentMethods: [
    {
      id: "pay-interac",
      label: "Interac e-Transfer",
      details: "Auto-deposit enabled. Use invoice number as the payment reference.",
      preferred: true,
      processingFeeEnabled: false,
      processingFeePercent: 0,
      processingFeeFlatAmount: 0,
      stripePaymentLink: "",
      stripeQrEnabled: false,
    },
    {
      id: "pay-card",
      label: "Credit Card",
      details: "Card payment can be arranged manually outside the app.",
      preferred: false,
      processingFeeEnabled: true,
      processingFeePercent: 2.9,
      processingFeeFlatAmount: 0.3,
      stripePaymentLink: "",
      stripeQrEnabled: false,
    },
    {
      id: "pay-cash",
      label: "Cheque / Cash",
      details: "Make cheques payable to your business name.",
      preferred: false,
      processingFeeEnabled: false,
      processingFeePercent: 0,
      processingFeeFlatAmount: 0,
      stripePaymentLink: "",
      stripeQrEnabled: false,
    },
  ],
  notes:
    "Payment is due within the agreed terms. Please include the invoice number when sending payment.",
  amountPaid: 0,
};

export default async function HomePage() {
  const { supabase, user } = await getOptionalSession();

  if (user) {
    try {
      const context = await ensureOrganizationContextForUser(supabase, user);

      if (context) {
        redirect("/dashboard");
      }
    } catch {}
  }

  return (
    <main className="relative min-h-screen bg-[var(--background)]">
      {/* Top Header */}
      <header className="bg-white border-b border-[var(--border)] sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-[var(--accent)] text-white">
              <span className="font-bold text-lg leading-none">D</span>
            </div>
            <span className="font-semibold text-[var(--foreground)] tracking-tight">DesignBayInvoice</span>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <Link className="btn btn-primary text-sm px-4" href="/dashboard">
                Dashboard
              </Link>
            ) : null}
            <Link className="btn btn-secondary text-sm px-4" href="/login">
              Sign in
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              Professional invoicing, simplified.
            </h1>
            <p className="mt-6 text-lg text-[var(--muted)] leading-8">
              DesignBayInvoice provides a clean, distraction-free environment for Canadian studios to generate, manage, and print invoices without the overhead of heavy accounting software.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link className="btn btn-primary px-6 py-3 text-base" href="/login">
                Get started
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
              <Link className="btn btn-secondary px-6 py-3 text-base" href="/guest">
                Try without signing in
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-[var(--muted)]">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[var(--accent)]" /> Free forever</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[var(--accent)]" /> Secure login</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="card-surface overflow-hidden border border-[rgba(32,34,35,0.08)] bg-[linear-gradient(180deg,#f8fbfa_0%,#eef3f1_100%)] p-4 sm:p-5 lg:p-6">
              <div className="relative overflow-hidden rounded-[1.25rem] border border-[rgba(32,34,35,0.08)] bg-[linear-gradient(180deg,#eff4f2_0%,#dde7e4_100%)] px-3 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:px-4 sm:py-5">
                <div className="pointer-events-none absolute inset-x-6 top-0 h-24 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.9),transparent_65%)]" />
                <div className="relative mx-auto w-[118mm] sm:w-[138mm] lg:w-[152mm]">
                  <div
                    className="origin-top-left"
                    style={{
                      transform: "scale(0.7238)",
                      width: "210mm",
                    }}
                  >
                    <InvoiceDocument invoice={landingInvoice} printable />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-[var(--border)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-[var(--foreground)]">Built for focused operations</h2>
            <p className="mt-4 text-[var(--muted)]">Everything you need to send a bill, nothing you don&apos;t.</p>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ title, copy, icon: Icon }) => (
              <div key={title} className="flex flex-col">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded bg-[#f4f6f8] text-[var(--foreground)] border border-[var(--border)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-[var(--foreground)]">{title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
