import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';

const deletionEmail = siteConfig.grievanceOfficer.email;
const subject = 'MultipleRide account deletion request';
const body = [
  'I want to request deletion of my MultipleRide account and associated data.',
  '',
  'App (Customer or Partner):',
  'Registered phone number or email:',
  '',
  'Please tell me how to verify ownership and confirm the outcome.',
].join('\r\n');
const requestUrl = `mailto:${deletionEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export function DeleteAccountPage() {
  return (
    <div className="flex flex-col w-full">
      <section className="relative w-full bg-[#f1f3f9] py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181c20] tracking-tight">
            Delete your MultipleRide account
          </h1>
          <p className="mt-3 text-sm text-[#46464c]">
            Request deletion of your MultipleRide Customer or MultipleRide Partner account and its associated data.
          </p>
        </div>
      </section>

      <section className="w-full py-12 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-2 items-start">
          <div className="rounded-2xl border border-[#c7c5cd]/30 p-6 sm:p-8 shadow-sm">
            <h2 className="font-headline text-xl font-bold text-[#181c20]">Request account deletion</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#46464c]">
              Open the email draft, add the app you use and your registered phone number or email, then send it.
            </p>
            <a
              href={requestUrl}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#544ec2] px-4 py-3 text-sm font-bold text-white hover:bg-[#413ba2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#544ec2]"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">mail</span>
              Email a deletion request
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#46464c]">
              You can also email{' '}
              <a href={`mailto:${deletionEmail}`} className="break-all font-semibold text-[#544ec2] underline">{deletionEmail}</a>
              {' '}with the subject <strong>{subject}</strong>.
            </p>
          </div>

          <div className="space-y-5 text-sm leading-relaxed text-[#46464c]">
            <div>
              <h2 className="font-headline text-base font-bold text-[#181c20] mb-1">What happens next</h2>
              <p>
                Support will verify that you own the account and explain the next steps, including how any open delivery or payment affects fulfillment. If you use the same sign-in for both apps, tell us which account you want to delete.
              </p>
              <p className="mt-2">Keep passwords, OTPs, bank details and identity documents out of the initial email.</p>
            </div>
            <div>
              <h2 className="font-headline text-base font-bold text-[#181c20] mb-1">Data retention</h2>
              <p>
                {siteConfig.legalBusinessName} may retain transaction, invoice, settlement or dispute records where required for legal, accounting, security or fraud-prevention purposes. See the{' '}
                <Link to="/privacy#account-deletion" className="font-semibold text-[#544ec2] underline">Privacy Policy</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
