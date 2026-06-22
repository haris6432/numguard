export default function Terms() {
  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Terms of Service</h1>
      <p style={styles.updated}>Last updated: [DATE YOU PUBLISH THIS]</p>

      <p style={styles.p}>
        Welcome to NumGuard. These terms govern your use of our website and
        Android application (together, "the Service"), operated by Muhammad
        Haris. By using NumGuard, you agree to these terms.
      </p>

      <h2 style={styles.h2}>1. What NumGuard is</h2>
      <p style={styles.p}>
        NumGuard is a free, community-powered tool that lets users search and
        report phone numbers associated with spam, scam, fraud, robocalls, or
        telemarketing. All core features — searching a number and submitting
        a report — are free and do not require an account.
      </p>
      <p style={styles.p}>
        <strong>NumGuard is not a caller-identification or "who owns this
        number" service.</strong> We do not have access to, and do not
        provide, the identity of who a phone number is registered to. All
        information shown about a number comes entirely from reports
        submitted by other users of the Service.
      </p>

      <h2 style={styles.h2}>2. Accuracy of community reports</h2>
      <p style={styles.p}>
        Reports on NumGuard are submitted by members of the public, not
        verified by us before publication. While we apply basic
        abuse-prevention measures (rate limiting and duplicate-report
        throttling), we cannot guarantee that every report is accurate, fair,
        or made in good faith.
      </p>
      <p style={styles.p}>
        You should treat spam scores and reports as a helpful signal, not a
        guarantee. Use your own judgment before acting on any information
        shown.
      </p>

      <h2 style={styles.h2}>3. Acceptable use</h2>
      <p style={styles.p}>When using NumGuard, you agree not to:</p>
      <ul style={styles.ul}>
        <li>Submit false, defamatory, or malicious reports about a number with the intent to harm an innocent person or business</li>
        <li>Use automated tools, bots, or scripts to submit reports or queries at a volume beyond normal human use</li>
        <li>Attempt to access, scrape, or extract our database in bulk for purposes outside normal use of the Service</li>
        <li>Use the Service for any unlawful purpose, including in violation of Pakistan's Prevention of Electronic Crimes Act (PECA) 2016 or any other applicable law</li>
        <li>Attempt to interfere with, disrupt, or gain unauthorized access to our systems</li>
      </ul>
      <p style={styles.p}>
        We reserve the right to remove reports, suspend accounts, or restrict
        access for anyone who violates these terms.
      </p>

      <h2 style={styles.h2}>4. Accounts</h2>
      <p style={styles.p}>
        Creating an account is optional. If you create one, you are
        responsible for keeping your password secure and for all activity
        under your account. You must provide a real, working email address
        and accurate information.
      </p>

      <h2 style={styles.h2}>5. Advertising</h2>
      <p style={styles.p}>
        NumGuard is supported by advertising (Google AdSense / Google AdMob)
        so that it can remain completely free for all users. We do not
        control the specific content of third-party ads shown, though we
        expect our advertising partners to follow their own content policies.
      </p>

      <h2 style={styles.h2}>6. No warranty</h2>
      <p style={styles.p}>
        The Service is provided "as is" and "as available," without
        warranties of any kind, express or implied. We do not guarantee that
        the Service will be uninterrupted, error-free, or that any particular
        number's report status is accurate or complete.
      </p>

      <h2 style={styles.h2}>7. Limitation of liability</h2>
      <p style={styles.p}>
        To the fullest extent permitted by law, Muhammad Haris and NumGuard
        shall not be liable for any indirect, incidental, special, or
        consequential damages arising from your use of, or inability to use,
        the Service, including but not limited to damages resulting from
        reliance on community-submitted reports.
      </p>

      <h2 style={styles.h2}>8. Changes to the Service and these terms</h2>
      <p style={styles.p}>
        We may modify, suspend, or discontinue any part of the Service at any
        time. We may also update these terms; continued use after changes
        take effect means you accept the updated terms.
      </p>

      <h2 style={styles.h2}>9. Governing law</h2>
      <p style={styles.p}>
        These terms are governed by the laws of Pakistan. Any disputes shall
        be subject to the jurisdiction of the courts of Sindh, Pakistan.
      </p>

      <h2 style={styles.h2}>10. Contact</h2>
      <p style={styles.p}>
        For questions about these terms, contact: <strong>[YOUR EMAIL ADDRESS HERE]</strong>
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
};
