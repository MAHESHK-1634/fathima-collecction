import Breadcrumbs from '../../components/common/Breadcrumbs';

function PolicyShell({ breadcrumb, title, updatedPlaceholder, sections }) {
  return (
    <div className="py-3.5 sm:py-10">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: breadcrumb }]} />

        <article className="bg-white rounded-2xl sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-10 shadow-soft space-y-4 sm:space-y-6">
          <div className="border-b border-[#EFE2D5] pb-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
              Editable Sample Policy Document
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1C1C] mt-1">{title}</h1>
            <p className="text-xs text-[#7A4A22]/80 mt-2">
              Last Updated: {updatedPlaceholder} • Replace with finalised legal/business terms
              prior to launch.
            </p>
          </div>

          <div className="space-y-6">
            {sections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C]">{sec.heading}</h2>
                <p className="text-sm text-[#7A4A22] leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}

export function ShippingPolicyPage() {
  return (
    <PolicyShell
      breadcrumb="Shipping Policy"
      title="Shipping Policy"
      updatedPlaceholder="[Placeholder Date — 2026]"
      sections={[
        {
          heading: '1. Pan-India Delivery Estimates',
          body: 'Sample policy text: Orders are typically processed within 24–48 business hours and delivered across serviceable Indian PIN codes within 3–6 business days.',
        },
        {
          heading: '2. Shipping Charges & Free Shipping Eligibility',
          body: 'Sample policy text: Orders of ₹999 and above qualify for complimentary shipping across India. Orders below ₹999 incur a standard ₹79 shipping charge.',
        },
        {
          heading: '3. PIN Code Availability & Tracking',
          body: 'Sample policy text: Shoppers can verify estimated delivery timelines and Cash on Delivery availability on any product page using a 6-digit Indian PIN code. Tracking updates are displayed under My Account > My Orders.',
        },
      ]}
    />
  );
}

export function ReturnPolicyPage() {
  return (
    <PolicyShell
      breadcrumb="Return & Exchange Policy"
      title="Return & Exchange Policy"
      updatedPlaceholder="[Placeholder Date — 2026]"
      sections={[
        {
          heading: '1. Return & Exchange Window',
          body: 'Sample policy text (editable): Eligible items may be requested for return or size exchange within 7 days of delivery from the My Account > Return & Exchange section.',
        },
        {
          heading: '2. Product Condition Requirements',
          body: 'Sample policy text: Returned garments must be unused, unwashed, and accompanied by all original brand tags, folded packaging, and accessories/blouse pieces.',
        },
        {
          heading: '3. Refund & Exchange Process',
          body: 'Sample policy text: Size exchanges are dispatched once the pickup is verified, subject to stock availability. Approved refunds are processed back to the original payment method or bank/UPI account for COD orders.',
        },
        {
          heading: '4. Non-Returnable Items',
          body: 'Sample policy text: Custom-altered outfits, clearance items marked Final Sale, and worn or damaged products outside transit damage are not eligible for return.',
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <PolicyShell
      breadcrumb="Terms & Conditions"
      title="Terms & Conditions"
      updatedPlaceholder="[Placeholder Date — 2026]"
      sections={[
        {
          heading: '1. General Use',
          body: 'Placeholder legal text: By accessing and browsing the Fathima Ladis Collection storefront, you agree to review and comply with these terms once finalised by the business.',
        },
        {
          heading: '2. Product Descriptions & Pricing',
          body: 'Placeholder legal text: All prices are displayed in Indian Rupees (INR ₹). Slight colour variations may occur due to photographic lighting and screen settings.',
        },
        {
          heading: '3. Orders & Prototype Notice',
          body: 'This frontend storefront uses demonstration data and LocalStorage persistence. Replace placeholder terms with legal counsel-approved terms before accepting live orders.',
        },
      ]}
    />
  );
}

export function PrivacyPolicyPage() {
  return (
    <PolicyShell
      breadcrumb="Privacy Policy"
      title="Privacy Policy"
      updatedPlaceholder="[Placeholder Date — 2026]"
      sections={[
        {
          heading: '1. Information Collected',
          body: 'Placeholder privacy text: In this frontend demonstration, cart, wishlist, address, and simulated account preferences are stored locally in your browser via LocalStorage.',
        },
        {
          heading: '2. Use of Customer Details',
          body: 'Placeholder privacy text: When connected to a live backend, contact numbers, Indian PIN codes, and delivery addresses are used strictly for order fulfilment and customer support.',
        },
        {
          heading: '3. Data Protection',
          body: 'Placeholder privacy text: Replace this section with your official GDPR/DPDP-compliant privacy statement before production launch.',
        },
      ]}
    />
  );
}
