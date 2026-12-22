import { Link } from 'react-router';
import Band from '../components/Band.jsx';
import Seo from '../components/Seo.jsx';
import { SITE } from '../config/site.js';

export default function DataDeletion() {
  return (
    <>
      <Seo file="data-deletion.html" />
      <Band>
        <div className="stack" style={{ maxWidth: '68ch' }}>
          <p className="eyebrow">Legal</p>
          <h1 style={{ fontSize: 'var(--fs-3xl)' }}>Data deletion instructions</h1>
          <p className="small muted">Last updated 15 December 2026</p>
        </div>
      </Band>
      <Band alt>
        <div className="article">
          <p>
            {SITE.legalName} (&ldquo;Afra Ventures&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your right to control your
            personal data. This page explains how to request deletion of data collected through{' '}
            <strong>afraventures.in</strong> or our Meta-connected application{' '}
            <strong>Afra Social</strong> (<strong>gift.afraventures.in</strong>), including
            Instagram and Facebook comments, direct messages (DMs), usernames and follow status.
          </p>

          <h2>How to request data deletion</h2>
          <p>Follow these steps to ask us to delete your data:</p>
          <ol>
            <li>
              <strong>Send an email to our privacy contact.</strong> Write to{' '}
              <a href={`mailto:${SITE.email}?subject=Data%20Deletion%20Request`}>{SITE.email}</a>{' '}
              with the subject line <strong>Data Deletion Request</strong>.
            </li>
            <li>
              <strong>Include details to identify your records.</strong> Tell us your Instagram or
              Facebook username (or the email address you used with us), and mention{' '}
              <strong>Afra Social (gift.afraventures.in)</strong> or the connected page/account you
              interacted with so we can locate your data quickly.
            </li>
            <li>
              <strong>Optional — remove app access in Meta.</strong> If you connected a Facebook or
              Instagram business account to Afra Social, you can also revoke permissions directly
              in your Facebook or Instagram settings under{' '}
              <em>Settings &amp; Privacy → Settings → Business Integrations</em> (or{' '}
              <em>Apps and Websites</em>) by selecting <strong>Afra Social</strong> and choosing{' '}
              <strong>Remove</strong>.
            </li>
          </ol>

          <h2>What we delete</h2>
          <p>
            Once we verify your request, we permanently delete your stored Instagram and Facebook
            comments, direct messages (DMs), usernames, follow-status records, and any related
            enquiry or workflow logs held in our systems, except where we are required by law to
            retain specific billing or tax records.
          </p>

          <h2>Promised response and deletion time</h2>
          <p>
            We acknowledge deletion requests within <strong>2 working days</strong> and complete
            full deletion of your data within <strong>30 days</strong> of receiving your request.
            We will email you at the address you wrote from to confirm once the deletion is
            complete.
          </p>

          <h2>Contact us</h2>
          <p>
            For data deletion requests or any questions about this process, email{' '}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. You can also read our full{' '}
            <Link to="/privacy/">Privacy policy</Link>.
          </p>
          <p className="small muted">
            {SITE.legalName}, CIN {SITE.cin}, {SITE.address.street}, {SITE.address.locality}{' '}
            {SITE.address.postalCode}, India.
          </p>
        </div>
      </Band>
    </>
  );
}
