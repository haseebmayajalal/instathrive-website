import React, { useState, useMemo } from 'react';
import { Printer, Lock, CheckSquare, Square, FileText } from 'lucide-react';
import { SITE_CONFIG } from '../../constants/site';

const SITUATIONS = [
  {
    id: 'employee',
    label: 'T4 Employee',
    docs: [
      { id: 't4', name: 'T4 — Statement of Remuneration Paid (from all employers)' },
      { id: 'noa', name: 'Prior-Year Notice of Assessment (NOA) from CRA' },
      { id: 'medical', name: 'Medical, Dental & Pharmacy Annual Receipts' },
      { id: 'charity', name: 'Official Charitable Donation & Political Contribution Receipts' },
    ],
  },
  {
    id: 'student',
    label: 'Student (T2202)',
    docs: [
      { id: 't2202', name: 'T2202 — Tuition and Enrolment Certificate' },
      { id: 't4a-scholarship', name: 'T4A — Scholarships, Bursaries or RESP Withdrawals' },
      { id: 'student-loan', name: 'Official Student Loan Interest Statement (OSAP / NSLSC)' },
    ],
  },
  {
    id: 'senior',
    label: 'Senior (OAS/CPP)',
    docs: [
      { id: 't4aoas', name: 'T4A(OAS) — Old Age Security Slip' },
      { id: 't4ap', name: 'T4A(P) — Canada Pension Plan (CPP) Benefits Slip' },
      { id: 't4rif', name: 'T4A / T4RIF — Pension, Annuity or RRIF Income Slips' },
      { id: 'property-tax', name: 'Ontario Property Tax / Rent Receipts (for ON-BEN / OTB)' },
    ],
  },
  {
    id: 'selfEmployed',
    label: 'Self-Employed / Freelancer',
    docs: [
      { id: 'biz-income', name: 'Summary of Gross Business / Freelance Income & Invoices (T2125)' },
      { id: 'biz-expenses', name: 'Categorized Business Expenses (software, supplies, advertising, insurance)' },
      { id: 'vehicle-log', name: 'Vehicle Mileage Log & Auto Expense Summary (if used for business)' },
      { id: 'hst-summary', name: 'GST/HST Collected & Input Tax Credits (if registered)' },
    ],
  },
  {
    id: 'rental',
    label: 'Rental Property',
    docs: [
      { id: 'rent-income', name: 'Total Gross Rental Income Collected (T776)' },
      { id: 'mortgage-int', name: 'Annual Mortgage Interest Statement (interest portion only)' },
      { id: 'rental-exp', name: 'Property Taxes, Insurance, Utilities, Condo Fees & Repairs' },
    ],
  },
  {
    id: 'investments',
    label: 'Investments / RRSP / FHSA',
    docs: [
      { id: 'rrsp-fhsa', name: 'RRSP & First Home Savings Account (FHSA) Contribution Receipts' },
      { id: 't5-t3', name: 'T5 (Investment Income) & T3 (Trust / ETF / Mutual Fund Income)' },
      { id: 't5008', name: 'T5008 / Realized Capital Gains & Losses Trading Summary' },
    ],
  },
  {
    id: 'wfh',
    label: 'Work-from-Home',
    docs: [
      { id: 't2200', name: 'Signed Form T2200 — Declaration of Conditions of Employment' },
      { id: 'wfh-costs', name: 'Home Workspace Square Footage, Internet, Rent & Utility Totals' },
    ],
  },
  {
    id: 'incorporated',
    label: 'Incorporated Small Business',
    docs: [
      { id: 'corp-books', name: 'Cloud Bookkeeping Access (QBO / Xero) or Year-End Trial Balance' },
      { id: 'corp-bank', name: 'Corporate Bank & Credit Card Statements (Full Fiscal Year)' },
      { id: 'corp-prior', name: 'Prior-Year Corporate T2 Return, Notice of Assessment & Articles of Incorporation' },
      { id: 'corp-payroll', name: 'Payroll Summaries, T4/T5 Filings & Shareholder Loan Details' },
    ],
  },
];

export default function TaxChecklist() {
  const [selectedIds, setSelectedIds] = useState(['employee', 'investments']);
  const [checkedDocs, setCheckedDocs] = useState({});

  const toggleSituation = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const checklistItems = useMemo(() => {
    const items = [];
    const seen = new Set();

    // Always include basic ID / direct deposit item when anything is selected
    if (selectedIds.length > 0) {
      items.push({
        id: 'basic-info',
        category: 'General Essentials',
        name: 'Government Photo ID, Marital Status Update & CRA Direct Deposit Info',
      });
      seen.add('basic-info');
    }

    SITUATIONS.forEach((situation) => {
      if (selectedIds.includes(situation.id)) {
        situation.docs.forEach((doc) => {
          if (!seen.has(doc.id)) {
            seen.add(doc.id);
            items.push({
              ...doc,
              category: situation.label,
            });
          }
        });
      }
    });

    return items;
  }, [selectedIds]);

  const gatheredCount = checklistItems.filter((item) => checkedDocs[item.id]).length;

  const toggleDoc = (docId) => {
    setCheckedDocs((prev) => ({ ...prev, [docId]: !prev[docId] }));
  };

  return (
    <div className="space-y-6">
      {/* Step 1: Situation Selector */}
      <div className="no-print">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
          1. Check everything that applies to you this tax year
        </p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {SITUATIONS.map((situation) => {
            const active = selectedIds.includes(situation.id);
            return (
              <button
                key={situation.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSituation(situation.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'border-brand-red bg-brand-red text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {active ? (
                  <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Square className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                )}
                {situation.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Printable Tailored Checklist */}
      <div className="printable-checklist rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-brand-red" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-navy">
                Your Personalized CRA Document Checklist
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {checklistItems.length > 0
                ? `${gatheredCount} of ${checklistItems.length} items checked off · ${SITE_CONFIG.firmName} (${SITE_CONFIG.location})`
                : 'Select one or more profiles above to generate your tailored document list.'}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              disabled={checklistItems.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
            <a
              href={SITE_CONFIG.links.clientPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-emerald px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-emeraldDark"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Ready? Upload via Client Portal
            </a>
          </div>
        </div>

        {checklistItems.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            Select at least one option above (for example,{' '}
            <strong className="text-navy">T4 Employee</strong> or{' '}
            <strong className="text-navy">Self-Employed / Freelancer</strong>) to
            build your personalized CRA checklist.
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-slate-200/70 rounded-xl border border-slate-200 bg-white">
            {checklistItems.map((doc) => {
              const isChecked = Boolean(checkedDocs[doc.id]);
              return (
                <li key={doc.id}>
                  <label className="flex cursor-pointer items-start gap-3 px-4 py-3 transition-colors hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleDoc(doc.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 accent-emerald-600"
                    />
                    <div className="min-w-0 flex-1">
                      <span
                        className={`block text-sm font-medium ${
                          isChecked
                            ? 'text-slate-400 line-through'
                            : 'text-navy'
                        }`}
                      >
                        {doc.name}
                      </span>
                      <span className="mt-0.5 inline-block text-[11px] font-medium text-slate-500">
                        {doc.category}
                      </span>
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
