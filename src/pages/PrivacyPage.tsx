import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';

export function PrivacyPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="relative w-full bg-[#f1f3f9] py-12 lg:py-16 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e6e8ee] text-[#544ec2] mb-3">
            <span className="material-symbols-outlined text-[16px]">privacy_tip</span>
            <span className="font-code-waybill text-xs font-bold uppercase tracking-wider">
              DATA GOVERNANCE & PRIVACY
            </span>
          </div>

          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181c20] tracking-tight">
            Privacy Policy
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#46464c] mt-3 font-code-waybill">
            <span>Last Updated: {siteConfig.policies.privacyLastUpdated}</span>
            <span>·</span>
            <span>Operated by {siteConfig.legalBusinessName}</span>
          </div>
        </div>
      </section>

      {/* Policy Prose Content */}
      <section className="w-full py-16 bg-[#ffffff]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate max-w-none text-[#181c20]">
          <div className="bg-[#f7f9ff] p-5 rounded-xl border border-[#c7c5cd]/30 mb-8 text-xs sm:text-sm text-[#46464c] leading-relaxed">
            <span className="font-bold text-[#181c20] block mb-1">Notice to Customers, Merchants, and Driver-Partners:</span>
            This Privacy Policy explains how {siteConfig.legalBusinessName} ("MultipleRide", "we", "us", or "our") collects, processes, stores, and protects personal and location data when you use the MultipleRide mobile applications, web platforms, and intra-city goods dispatch services in Jodhpur, Rajasthan, India. MultipleRide is strictly a physical freight, material, and parcel transportation platform; passenger cab or taxi transportation is not provided.
          </div>

          <div className="space-y-8 text-xs sm:text-sm leading-relaxed text-[#46464c]">
            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                1. Introduction
              </h2>
              <p>
                {siteConfig.legalBusinessName} respects your privacy and is committed to protecting your personal information. This Privacy Policy details our practices concerning data collection, transmission, retention, and deletion in accordance with Indian information technology laws and international platform standards, including Apple App Store and Google Play guidelines.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                2. Information We Collect
              </h2>
              <p>
                We only collect data necessary to organize, assign, execute, track, and record physical goods transportation requests. We categorize the collected information as outlined below.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                3. Account Information
              </h2>
              <p>
                When you create a shipper or merchant account, we collect your name, mobile phone number, business or entity name, and email address. For driver-partners we use your name, mobile number, email address, date of birth, residential address and any optional gender information you provide to manage your profile and check eligibility. We collect your profile photo, driving licence details, registration certificate, vehicle photos and supporting documents for verification. A document photo uploads when you select it or confirm the camera capture. We do not need access to your entire gallery.
              </p>
              <p>
                When you request a phone sign-in code, Google receives and stores your phone number through Firebase Authentication to verify sign-in and prevent spam and abuse across Google services. We use your user ID to associate trips, payments and requests with your account.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                4. Location Information
              </h2>
              <p>
                <strong className="text-[#181c20]">Shippers & Consignees:</strong> We collect precise or approximate geolocation coordinates for designated pickup loading bays and successive delivery drop stations to compute optimal routing trajectories across Jodhpur.
              </p>
              <p className="mt-2">
                <strong className="text-[#181c20]">Driver-Partners:</strong> MultipleRide Partner uses precise location for nearby trip requests, navigation, estimated arrival times and live delivery tracking. It sends location to the trip service while you are online or have an active trip, including when the app is minimized or the screen is locked. The assigned customer can see your location during their delivery. If you stay online after the final drop, updates continue for nearby requests. To stop updates, go offline when no trip is active or sign out.
              </p>
              <p>
                Google Maps and routing services process coordinates to provide maps and directions. The trip screen also uses your location to show arrival reminders.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                5. Pickup & Drop Information
              </h2>
              <p>
                Under our single-origin transport architecture, we collect loading dock details, contact supervisor names, phone numbers, and physical cargo descriptions (e.g. textile bundles, retail cartons, hardware crates) to ensure appropriate vehicle compatibility.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                6. Multi-Drop Sequence Information
              </h2>
              <p>
                For multi-drop orders, we collect the geographic coordinates and contact details for each sequential destination stop (Drop 1 through up to Drop 8). This data is shared with the assigned driver-partner strictly in the calculated execution order to facilitate smooth package handover.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                7. Trip & Waybill Information
              </h2>
              <p>
                We record booking and trip identifiers, departure and completion times, distances and delivery verification results. A delivery photo captured by the driver-partner may be stored as proof of handover.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                8. Payment Information
              </h2>
              <p>
                Third-party payment providers process digital transactions. We keep transaction references, amounts and settlement statuses for payments, accounting and reconciliation. MultipleRide does not store complete debit or credit card numbers or banking passwords.
              </p>
              <p className="mt-2">
                When bank linking is available and a driver-partner uses it, we send the account holder name, bank account number and IFSC to our payout provider to verify and register the payout destination. We retain the holder name, IFSC, masked account reference, and verification and payout records.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                9. Communications
              </h2>
              <p>
                We process in-app messages, trip references, sender IDs and timestamps to deliver chat to the other participant and handle support requests. When you contact support, we use the details you provide to respond. Partner does not need access to your address book, SMS inbox or call history.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                10. Device & Technical Information
              </h2>
              <p>
                Our services and their SDKs may process IP addresses, app and device versions, installation identifiers and diagnostic information for security, navigation, troubleshooting and reliable delivery of notifications.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                11. Push Notifications
              </h2>
              <p>
                Firebase Cloud Messaging uses installation identifiers and push tokens for trip requests, chat, delivery and account alerts. You can disable notifications in device settings. Login codes are sent by SMS.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                12. Third-Party Services
              </h2>
              <p>
                We use Google Maps for maps and routing, Firebase for sign-in and notifications, cloud storage and scanning services for uploaded documents and delivery photos, and Razorpay for supported payments and wallet recharges. Payment services may process transaction, account and device information for payment processing and fraud prevention.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                13. How We Use Information
              </h2>
              <p>
                Collected data is used strictly to:
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-1">
                <li>Pair dispatch orders with nearby commercial driver-partners;</li>
                <li>Calculate distances and display live transit progress;</li>
                <li>Verify recipient identity via secure OTP or digital signature;</li>
                <li>Generate and store digital freight waybills and VAT/GST tax invoices;</li>
                <li>Investigate lost, delayed, or disputed cargo consignments;</li>
                <li>Prevent fraudulent requests and unauthorized system access.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                14. How We Share Information
              </h2>
              <p>
                We do not sell, rent, or monetize your personal data. We disclose information only:
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-1">
                <li>To assigned driver-partners (pickup location, destination waypoints, cargo volume);</li>
                <li>To the assigned customer for delivery tracking, including driver and vehicle details and live location during the trip;</li>
                <li>To the service providers described above for authentication, routing, verification, payments, delivery and security;</li>
                <li>To law enforcement or government authorities when required by mandatory legal warrant;</li>
                <li>Within {siteConfig.legalBusinessName} operational departments for customer support.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                15. Data Retention
              </h2>
              <p>
                We retain account and verification information to operate and secure accounts. After a verified deletion request is fulfilled, we retain only records needed for legitimate obligations such as tax, accounting, disputes, security or fraud prevention. The records retained and their retention period depend on the obligation involved.
              </p>
            </div>

            <div id="account-deletion" className="scroll-mt-24">
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                16. Account Deletion
              </h2>
              <p>
                You can request deletion of your MultipleRide account and its associated data through our{' '}
                <Link to="/delete-account" className="text-[#544ec2] font-bold underline">
                  account deletion page
                </Link>{' '}or by emailing{' '}
                <a href={`mailto:${siteConfig.grievanceOfficer.email}`} className="text-[#544ec2] font-bold underline">{siteConfig.grievanceOfficer.email}</a>.
              </p>
              <p className="mt-2">
                In supported versions of MultipleRide Partner, the request option is under Account → Settings → Delete account. Provide your registered phone number or email and specify Customer or Partner. Support verifies ownership, confirms the scope of the request and explains any records that must be retained.
              </p>
              <p>
                You can use the deletion page without installing the app or signing in. We use your contact details and request reference to verify and track your request. Once Partner deletion is complete, we remove your driver profile details, licence information, identity and vehicle documents, vehicle records and messages you sent as a driver. A Customer account using the same phone number stays active.
              </p>
              <p>
                We may keep the shared sign-in record, a record of account closure, and trip, payment and dispute records for the purposes described above. Contact support for the retention period that applies to your request.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                17. Data Security
              </h2>
              <p>
                We use encrypted connections for app requests to MultipleRide and restrict access to private records by role. Never send a sign-in code, card PIN or banking password to support.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                18. User Rights
              </h2>
              <p>
                You have the right to inspect your stored account details, update erroneous contact numbers, request digital copies of your historic waybill archives, or withdraw marketing consent by contacting our privacy desk.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                19. Children's Privacy
              </h2>
              <p>
                MultipleRide is a commercial goods transport service designed for adult traders, businesses, and individuals aged 18 and older. We do not knowingly collect personal information from minors.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                20. Changes to Policy
              </h2>
              <p>
                Any material revisions to this Privacy Policy will be announced on this page with an updated effective date. Continued use of MultipleRide after updates constitutes acceptance of the modified terms.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-lg sm:text-xl font-bold text-[#181c20] mb-2">
                21. Contact Us
              </h2>
              <p>
                For privacy inquiries or data access requests, please contact:
              </p>
              <div className="bg-[#f1f3f9] p-4 rounded-xl font-code-waybill text-xs space-y-1 mt-2 border border-[#c7c5cd]/30">
                <div className="font-bold text-[#181c20]">{siteConfig.legalBusinessName} — Privacy Desk</div>
                <div>Address: {siteConfig.businessAddress}</div>
                <div>Email: <a href={`mailto:${siteConfig.supportEmail}`} className="text-[#544ec2] underline">{siteConfig.supportEmail}</a></div>
                <div>Telephone: {siteConfig.supportPhone}</div>
                <div>Operating City: {siteConfig.operatingCity}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
