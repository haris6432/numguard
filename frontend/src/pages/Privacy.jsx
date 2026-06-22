export default function Privacy() {
  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Privacy Policy</h1>
      <p style={styles.updated}>Last updated: [DATE YOU PUBLISH THIS]</p>

      <p style={styles.p}>
        NumGuard ("we", "our", "the Service") is a free, community-powered tool
        for checking and reporting spam, scam, and fraud phone numbers,
        available as a website and an Android application. This policy
        explains what information we collect, how we use it, and what choices
        you have. By using NumGuard, you agree to this policy.
      </p>

      <h2 style={styles.h2}>1. Information we collect</h2>
      <p style={styles.p}>
        <strong>Phone numbers you search or report.</strong> When you look up
        a number, that number is sent to our server to check it against
        community reports. When you submit a report, the number, the category
        you select (e.g. scam, robocall), and any comment you write are stored
        in our database so other users can see them. Reported numbers are
        about third parties (the caller), not about you.
      </p>
      <p style={styles.p}>
        <strong>Account information (optional).</strong> Creating an account
        is never required to search or report numbers. If you choose to
        create one, we collect your name, email address, and a securely
        hashed password (we never store your actual password — only an
        irreversible cryptographic hash of it).
      </p>
      <p style={styles.p}>
        <strong>Technical information.</strong> Like virtually all websites
        and apps, our servers automatically log the IP address of requests,
        for the sole purpose of preventing abuse (e.g. stopping one source
        from flooding the system with fake reports). We do not use IP
        addresses to identify or track individual users for any other purpose.
      </p>
      <p style={styles.p}>
        <strong>Advertising data.</strong> If you see ads in NumGuard, our
        advertising partner (Google AdSense / Google AdMob) may collect
        information according to their own privacy practices, including
        approximate location and device identifiers, to show relevant ads. We
        do not control this data directly. You can review and adjust your ad
        personalization settings at{' '}
        <a href="https://adssettings.google.com" target="_blank" rel="noreferrer" style={styles.link}>
          adssettings.google.com
        </a>.
      </p>

      <h2 style={styles.h2}>2. How we use this information</h2>
      <ul style={styles.ul}>
        <li>To show you spam/scam report results when you search a number</li>
        <li>To let other users benefit from reports you submit</li>
        <li>To secure your account, if you create one</li>
        <li>To prevent abuse of the reporting system (fake or repeated mass reports)</li>
        <li>To show advertising that supports keeping NumGuard free for everyone</li>
      </ul>
      <p style={styles.p}>
        We do not sell your personal information to anyone. We do not use the
        phone numbers in our database to send marketing messages, robocalls,
        or SMS of any kind.
      </p>

      <h2 style={styles.h2}>3. What we do not do</h2>
      <ul style={styles.ul}>
        <li>We do not claim to identify who owns a phone number. NumGuard only shows what the community has reported about a number — it is not a directory of private individuals' identities.</li>
        <li>We do not access your phone's contacts, call log, or SMS messages. The Android app does not request or use any such permissions.</li>
        <li>We do not share your account email or password with any third party.</li>
      </ul>

      <h2 style={styles.h2}>4. Your choices</h2>
      <ul style={styles.ul}>
        <li>You can use NumGuard's core search and reporting features without ever creating an account.</li>
        <li>If you have an account, you may request that we delete it and the personal information tied to it (your name and email) by contacting us at the email below. Reports you submitted remain in the public database to preserve their usefulness to others, but will no longer be linked to your name once your account is deleted.</li>
        <li>You can ask us to correct your account information at any time.</li>
      </ul>

      <h2 style={styles.h2}>5. Data retention</h2>
      <p style={styles.p}>
        We keep number reports indefinitely, since their value comes from
        being a historical record other users can rely on. Account
        information is kept for as long as your account exists, and deleted
        upon a verified deletion request.
      </p>

      <h2 style={styles.h2}>6. Children's privacy</h2>
      <p style={styles.p}>
        NumGuard is not directed at children under 13, and we do not
        knowingly collect personal information from children under 13.
      </p>

      <h2 style={styles.h2}>7. Changes to this policy</h2>
      <p style={styles.p}>
        We may update this policy as the Service grows. We will update the
        "Last updated" date above when we do. Continued use of NumGuard after
        a change means you accept the updated policy.
      </p>

      <h2 style={styles.h2}>8. Contact us</h2>
      <p style={styles.p}>
        For any privacy questions, requests, or concerns, contact:{' '}
        <strong>[YOUR EMAIL ADDRESS HERE]</strong>
      </p>

      <p style={styles.footnote}>
        This policy is written to comply with general data protection
        practices and the requirements of Google AdSense, Google AdMob, and
        the Google Play Store, as well as Pakistan's Prevention of Electronic
        Crimes Act (PECA) 2016 regarding the handling of personal data.
      </p>
    </main>
  );
}

const styles = {
  container: { maxWidth: 680, margin: '0 auto', padding: '48px 24px 80px' },
  title: { fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 600, margin: '0 0 8px' },
  updated: { fontSize: 13, color: 'var(--text-muted)', marginBottom: 32 },
  h2: { fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 600, marginTop: 32, marginBottom: 10 },
  p: { fontSize: 15, lineHeight: 1.7, color: 'var(--ink-soft)', marginBottom: 14 },
  ul: { fontSize: 15, lineHeight: 1.7, color: 'var(--ink-soft)', paddingLeft: 22, marginBottom: 14 },
  link: { color: 'var(--amber-deep)', fontWeight: 600 },
  footnote: { fontSize: 13, color: 'var(--text-muted)', marginTop: 40, fontStyle: 'italic', borderTop: '1px solid var(--line)', paddingTop: 20 },
};
