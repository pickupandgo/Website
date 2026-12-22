import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';

const deletionEmail = siteConfig.grievanceOfficer.email;
const api = import.meta.env.VITE_DELETION_API_ORIGIN?.trim().replace(/\/$/, '');
const endpoint = api && /^(https:\/\/[\w.-]+|http:\/\/(localhost|127\.0\.0\.1):\d+)$/.test(api)
  ? api + '/v1/partner-deletion-requests' : null;

export function DeleteAccountPage() {
  const [role, setRole] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [receipt, setReceipt] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const retry = useRef('');
  const sending = useRef(false);
  const subject = 'MultipleRide ' + role + ' account deletion request';
  const body = 'Please verify my ownership and delete only my MultipleRide ' + role +
    ' account. Keep my other account active.\r\nRegistered phone number or email: ';
  const requestUrl = 'mailto:' + deletionEmail + '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint || role !== 'Partner' || !confirmed || sending.current || !/^[6-9]\d{9}$/.test(phone)) return;
    sending.current = true;
    setBusy(true);
    setError('');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 75000);
    try {
      retry.current ||= crypto.randomUUID();
      const response = await fetch(endpoint, {
        method: 'POST', credentials: 'same-origin', redirect: 'error', signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: 'PARTNER', phone: '+91' + phone, retryId: retry.current, confirmed }),
      });
      if (response.status === 429) {
        setError('Too many attempts. Try again later or email support below.');
        return;
      }
      if (response.status !== 202) throw new Error();
      const result = await response.json();
      if (typeof result?.reference !== 'string' ||
          !/^WEB-[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(result.reference)) throw new Error();
      setReceipt(result.reference);
      setPhone('');
    } catch {
      setError(controller.signal.aborted
        ? 'The request timed out. Retry with the same number or email support below.'
        : 'We could not confirm receipt. Retry or email support below.');
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-col w-full">
      <section className="relative w-full bg-[#f1f3f9] py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181c20] tracking-tight">
            Delete your MultipleRide account
          </h1>
          <p className="mt-3 text-sm text-[#46464c]">
            Request deletion of your MultipleRide Customer or MultipleRide Partner account and its associated data. You can request deletion here without the app or a sign-in.
          </p>
          <p className="mt-2 text-sm">In MultipleRide Partner, go to Account → Settings → Delete account. If you cannot access the app, select Partner below.
          </p>
        </div>
      </section>

      <section className="w-full py-12 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-2 items-start">
          <div className="rounded-2xl border border-[#c7c5cd]/30 p-6 sm:p-8 shadow-sm">
            <h2 className="font-headline text-xl font-bold text-[#181c20]">Request account deletion</h2>
            {receipt ? (
              <div role="status" className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm break-words">
                <strong>Partner request received</strong>
                <p className="my-2">{receipt}</p>
                Save this reference. Support must verify ownership before deletion. Your Customer account stays active.
              </div>
            ) : (
              <fieldset disabled={busy} className="mt-4 space-y-4 text-sm">
                <legend className="mb-2 font-semibold">Which account do you want to delete?</legend>
                {['Partner', 'Customer'].map(item => (
                  <label key={item} className="mr-5 inline-flex items-center gap-2">
                    <input name="role" type="radio" checked={role === item} onChange={() => {
                      setRole(item); setError(''); setPhone(''); setConfirmed(false); retry.current = '';
                    }} />
                    {item === 'Partner' ? 'Partner (Driver)' : item}
                  </label>
                ))}
                {role === 'Partner' && (
                  <p>Your Customer account stays active, even if you use the same phone number.</p>
                )}
                {role === 'Partner' && endpoint && (
                  <form onSubmit={send} className="space-y-4">
                    <label className="block">Registered mobile number (+91)
                      <input type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" required maxLength={10}
                        className="mt-2 block w-full rounded-lg border p-3" placeholder="10 digits"
                        value={phone} onChange={e => {
                          setPhone(e.target.value); setConfirmed(false); retry.current = ''; setError('');
                        }} />
                    </label>
                    <label className="flex items-start gap-2">
                      <input type="checkbox" required checked={confirmed} onChange={e => setConfirmed(e.target.checked)} />
                      Request deletion of my Partner account only.
                    </label>
                    <button type="submit" className="rounded-xl bg-[#544ec2] px-4 py-3 font-bold text-white disabled:opacity-60" disabled={busy}>
                      {busy ? 'Sending request…' : 'Submit Partner request'}
                    </button>
                    {busy && <p role="status">Waiting for confirmation. This can take up to 75 seconds.</p>}
                    {error && <p role="alert" className="text-red-700">{error}</p>}
                  </form>
                )}
                {role && !busy && (
                  <div>
                    <a href={requestUrl} className="font-semibold text-[#544ec2] underline">Email a {role} deletion request</a>
                    <p>Add your registered phone number or email and send the draft to {deletionEmail}. Opening it alone does not submit a request.</p>
                  </div>
                )}
              </fieldset>
            )}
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
              <h2 className="font-headline text-base font-bold text-[#181c20] mb-1">What happens to Partner data?</h2>
              <p className="mb-2">After verification and resolution of open trips or payments, Partner deletion removes driver profile details, licence information, identity and vehicle documents, vehicle records and messages sent as a driver. Shared sign-in details can remain for your Customer account.</p>
              <p>
                {siteConfig.legalBusinessName} may retain closure, trip, transaction, invoice, settlement or dispute records for as long as needed for legal, accounting, security or fraud-prevention purposes. Ask support which periods apply to your request. See the{' '}
                <Link to="/privacy#account-deletion" className="font-semibold text-[#544ec2] underline">Privacy Policy</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
