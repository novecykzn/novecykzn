import { ShippingAddressNotice } from "@/components/shipping-address-notice";

export type EftBankDetailsDisplay = {
  bankName: string;
  accountName: string;
  accountNumber: string;
  branchCode: string;
  accountType: string;
};

export function EftInstructionsPanel({
  orderReference,
  totalZar,
  contactEmail,
  addressLine,
  bank,
  showPlaceholdersNote = false,
  compact = false,
}: {
  orderReference: string;
  totalZar: string;
  contactEmail: string;
  addressLine?: string | null;
  bank: EftBankDetailsDisplay;
  showPlaceholdersNote?: boolean;
  compact?: boolean;
}) {
  const emailSubject = `Order ${orderReference}`;
  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <div
      className={`rounded-xl border border-[color:var(--color-border)] bg-novecy-white ${compact ? "p-4" : "p-6"}`}
    >
      <h3 className="text-sm font-semibold uppercase tracking-wide text-novecy-blue">
        EFT payment instructions
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-text-muted)]">
        Pay by EFT using the details below, then email your proof of payment (POP). Once we
        confirm payment, your order will be packed and sent to your approved profile address.
      </p>

      {showPlaceholdersNote ? (
        <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Banking details below are placeholders until live account information is configured.
        </p>
      ) : null}

      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-novecy-navy">
        <li>
          Transfer <strong>{totalZar}</strong> using the banking details below.
        </li>
        <li>
          Use payment reference:{" "}
          <span className="font-mono font-semibold text-novecy-blue">{orderReference}</span>
        </li>
        <li>
          Email your POP to{" "}
          <a href={mailtoHref} className="font-semibold text-novecy-blue hover:underline">
            {contactEmail}
          </a>
        </li>
      </ol>

      <div className="mt-4 rounded-lg border border-[#e0dedf] bg-white p-4 text-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-novecy-grey">
          Email subject line (use exactly)
        </p>
        <p className="mt-1 font-mono text-base font-semibold text-novecy-blue">{emailSubject}</p>
        <p className="mt-2 text-xs text-[color:var(--color-text-muted)]">
          Attach your bank proof of payment. Include your practice name in the email body if
          helpful.
        </p>
      </div>

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-novecy-grey">Amount</dt>
          <dd className="font-semibold text-novecy-navy">{totalZar}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Payment reference</dt>
          <dd className="font-mono font-semibold text-novecy-blue">{orderReference}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Bank</dt>
          <dd className="font-medium text-novecy-navy">{bank.bankName}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Account name</dt>
          <dd className="font-medium text-novecy-navy">{bank.accountName}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Account number</dt>
          <dd className="font-mono font-medium text-novecy-navy">{bank.accountNumber}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Branch code</dt>
          <dd className="font-mono font-medium text-novecy-navy">{bank.branchCode}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Account type</dt>
          <dd className="font-medium text-novecy-navy">{bank.accountType}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Email POP to</dt>
          <dd>
            <a href={`mailto:${contactEmail}`} className="font-medium text-novecy-blue hover:underline">
              {contactEmail}
            </a>
          </dd>
        </div>
      </dl>

      {!compact ? (
        <div className="mt-4 rounded-lg border border-[#e0dedf] bg-[#f9fbfc] px-3 py-3">
          <ShippingAddressNotice contactEmail={contactEmail} addressLine={addressLine} />
        </div>
      ) : null}
    </div>
  );
}
