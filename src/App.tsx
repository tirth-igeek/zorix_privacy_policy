function Section({ title, children, last }: { title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <section style={{ marginBottom: last ? 0 : 32 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111", borderBottom: "2px solid #e8f5f3", paddingBottom: 8, marginBottom: 14 }}>
        {title}
      </h2>
      <div style={{ color: "#333", fontSize: 15, lineHeight: 1.75 }}>
        {children}
      </div>
    </section>
  );
}

const h3Style: React.CSSProperties = {
  fontSize: 15,
  fontWeight: 700,
  color: "#075E54",
  margin: "20px 0 8px",
};

const highlightBox: React.CSSProperties = {
  background: "#fff8e1",
  border: "1px solid #ffe082",
  borderRadius: 8,
  padding: "14px 18px",
  marginTop: 12,
  marginBottom: 8,
  fontSize: 14,
  lineHeight: 1.7,
};

export default function App() {
  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: "#f7f9fc", minHeight: "100vh" }}>
      <header style={{ background: "#075E54", color: "#fff", padding: "28px 0 18px 0", textAlign: "center" }}>
        <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: 1 }}>Zorix</div>
        <div style={{ fontSize: 15, opacity: 0.85, marginTop: 4 }}>WhatsApp Status Saver – Privacy Policy</div>
      </header>

      <main style={{ maxWidth: 760, margin: "0 auto", padding: "40px 24px 60px" }}>
        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", padding: "40px 40px 48px" }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "#111", marginBottom: 6 }}>Privacy Policy</h1>
          <p style={{ color: "#555", fontSize: 14, marginBottom: 32 }}>
            <strong>Effective Date:</strong> May 1, 2026 &nbsp;
          </p>

          <Section title="1. Introduction">
            <p>
              Welcome to <strong>Zorix</strong>. This Privacy Policy describes how we handle information when
              you use our application. Zorix is a <strong>WhatsApp Status Saver</strong> app that provides the following features:
            </p>
            <ul>
              <li><strong>Save Status</strong> – Browse, preview, and save WhatsApp and WhatsApp Business status images and videos to your device gallery. This is the core and primary functionality of the app.</li>
              <li><strong>Repeat Text</strong> – Quickly repeat or copy text for reuse within chats</li>
              <li><strong>Click to Chat</strong> – Open a WhatsApp chat with any phone number without saving it as a contact</li>
            </ul>
            <p>By using the App, you agree to the practices described in this Privacy Policy.</p>
          </Section>

          <Section title="2. Permissions We Request">
            <h3 style={h3Style}>2.1 All Files Access – MANAGE_EXTERNAL_STORAGE (Core Permission)</h3>
            <p>
              Zorix requests the <strong>All Files Access</strong> (<code>android.permission.MANAGE_EXTERNAL_STORAGE</code>) permission.
              This is the <strong>core and only critical permission</strong> required for the app's primary functionality.
            </p>
            <div style={highlightBox}>
              <strong>Why this permission is required:</strong><br />
              WhatsApp stores status files in a hidden, protected directory on your device:
              <br /><code>Android/media/com.whatsapp/WhatsApp/Media/.Statuses</code><br />
              and for WhatsApp Business:
              <br /><code>Android/media/com.whatsapp.w4b/WhatsApp Business/Media/.Statuses</code><br /><br />
              These directories are <strong>not indexed by Android's MediaStore API</strong> and are
              <strong> not accessible via the Storage Access Framework (SAF)</strong> on Android 11 and above.
              The <code>MANAGE_EXTERNAL_STORAGE</code> permission is the <strong>only Android API</strong> that
              can read these protected paths. Without this permission, the app's entire core functionality
              is completely non-functional — users cannot view or save any WhatsApp statuses.
            </div>
            <p><strong>This permission is used exclusively to:</strong></p>
            <ul>
              <li>Read status image and video files from the WhatsApp <code>.Statuses</code> folder</li>
              <li>Save selected statuses to the user's local device gallery</li>
            </ul>
            <p><strong>We strictly do NOT use this permission to:</strong></p>
            <ul>
              <li>Access any files or folders outside of the WhatsApp <code>.Statuses</code> directory</li>
              <li>Upload, transmit, or share any files to any server or third party</li>
              <li>Scan, index, or read any other personal files on your device</li>
              <li>Collect any data for analytics, advertising, or any other purpose</li>
            </ul>
            <p>
              All file operations are performed <strong>entirely locally on your device</strong>.
              No media files are ever sent outside your device.
            </p>

            <h3 style={h3Style}>2.2 Media Permissions (Android 13+)</h3>
            <ul>
              <li><strong>READ_MEDIA_IMAGES</strong> – To read image status files on Android 13 and above</li>
              <li><strong>READ_MEDIA_VIDEO</strong> – To read video status files on Android 13 and above</li>
            </ul>

            <h3 style={h3Style}>2.3 Storage Permissions (Android 10 and below)</h3>
            <ul>
              <li><strong>READ_EXTERNAL_STORAGE</strong> – To read status files on older Android versions (maxSdkVersion 32)</li>
              <li><strong>WRITE_EXTERNAL_STORAGE</strong> – To save status files to gallery on older Android versions (maxSdkVersion 29)</li>
            </ul>

            <h3 style={h3Style}>2.4 Other Permissions</h3>
            <ul>
              <li><strong>Clipboard Access</strong> – Required for the Repeat Text feature to copy text to your device clipboard. No clipboard data is collected or transmitted.</li>
              <li><strong>Internet Permission</strong> – Required solely to open WhatsApp via the Click to Chat feature using WhatsApp's official URL scheme (wa.me). No personal data is sent to our servers.</li>
            </ul>
          </Section>

          <Section title="3. Information We Collect">
            <h3 style={h3Style}>3.1 Information We Do NOT Collect</h3>
            <p>We are committed to your privacy. The App does not collect, store, transmit, or share any personal information. Specifically, we do not collect:</p>
            <ul>
              <li>Your name, phone number, or contact details</li>
              <li>WhatsApp messages, chats, or call logs</li>
              <li>Your contacts list</li>
              <li>Any media files accessed through storage permissions</li>
              <li>Precise or approximate location data</li>
              <li>Payment or financial information</li>
              <li>Unique device identifiers for advertising purposes</li>
            </ul>

            <h3 style={h3Style}>3.2 Local Device Access Only</h3>
            <p>
              All operations happen locally on your device. Data is never sent to any external server.
              Files saved to your device are stored locally and subject to your device's own security settings.
            </p>
          </Section>

          <Section title="4. How We Use Information">
            <p>
              Since we do not collect personal information, we have no data to use, sell, or share.
              All processing happens entirely on your device. We do not have access to anything you do within the App.
            </p>
          </Section>

          <Section title="5. Google Play Policy Compliance">
            <p>
              Zorix complies fully with Google Play's{" "}
              <a href="https://play.google.com/about/privacy-security-deception/permissions/" target="_blank" rel="noreferrer" style={{ color: "#075E54" }}>
                All Files Access Permission policy
              </a>.
            </p>
            <ul>
              <li>The <code>MANAGE_EXTERNAL_STORAGE</code> permission is used <strong>only</strong> for the core functionality of reading WhatsApp status files</li>
              <li>No third-party data access occurs through this permission</li>
              <li>The app prominently displays a rationale to users before requesting this permission</li>
              <li>Users are directed to Settings → Special App Access → All files access to grant this permission</li>
              <li>The permission cannot be substituted with any more privacy-friendly alternative due to WhatsApp's hidden directory structure</li>
            </ul>
          </Section>

          <Section title="6. Third-Party Services">
            <p>The App interacts with the following third-party platforms:</p>
            <ul>
              <li>
                <strong>WhatsApp / Meta</strong> – The Save Status feature reads files created by WhatsApp,
                which is governed by Meta's own Privacy Policy. We encourage you to review WhatsApp's privacy
                practices at{" "}
                <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noreferrer" style={{ color: "#075E54" }}>
                  whatsapp.com/legal/privacy-policy
                </a>.
              </li>
              <li>
                <strong>Google Play Services</strong> – If distributed via the Google Play Store, Google's standard
                analytics and crash reporting may apply per Google's Privacy Policy.
              </li>
            </ul>
            <p>We are not affiliated with, endorsed by, or officially connected to WhatsApp or Meta Platforms, Inc.</p>
          </Section>

          <Section title="7. Children's Privacy">
            <p>
              The App is not directed at children under the age of 13. We do not knowingly collect any personal
              information from children. If you believe a child has provided us with personal information, please
              contact us so we can take appropriate action.
            </p>
          </Section>

          <Section title="8. Data Security">
            <p>
              Because we do not collect or transmit any personal data, there is no personal data stored on our
              servers to protect. Data saved to your device (such as downloaded statuses) is stored locally and
              is subject to your device's own security settings. We recommend keeping your device updated and
              using a screen lock for protection.
            </p>
          </Section>

          <Section title="9. Your Rights">
            <p>
              Under the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023
              (India), you have the right to:
            </p>
            <ul>
              <li>Know what personal data is collected about you (we collect none)</li>
              <li>Request deletion of any personal data (none exists with us)</li>
              <li>Withdraw consent at any time by uninstalling the App</li>
            </ul>
            <p>
              Since we do not collect personal data, these rights are inherently satisfied. For any concerns,
              please reach out to us using the contact details below.
            </p>
          </Section>

          <Section title="10. Changes to This Privacy Policy">
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted within the App or
              on our distribution page with an updated Effective Date. Continued use of the App after any changes
              constitutes your acceptance of the revised policy. We encourage you to review this policy periodically.
            </p>
          </Section>

          <Section title="11. Contact Us" last>
            <p>If you have any questions or concerns about this Privacy Policy, please contact us at:</p>
            <div style={{ background: "#f0faf8", border: "1px solid #c8e6e2", borderRadius: 8, padding: "18px 22px", marginTop: 14 }}>
              <div style={{ marginBottom: 6 }}><strong>App Name:</strong> Zorix – Status Saver & Direct Chat</div>
              <div style={{ marginBottom: 6 }}><strong>Developer:</strong> iGeek Tech</div>
              <div style={{ marginBottom: 6 }}><strong>Developer Location:</strong> Surat, Gujarat, India</div>
              <div><strong>Email:</strong>{" "}
                <a href="mailto:info@igeektech.com" style={{ color: "#075E54" }}>info@igeektech.com</a>
              </div>
            </div>
            <p style={{ marginTop: 18, color: "#666", fontSize: 13 }}>
              We will respond to all inquiries within 15 business days.
            </p>
            <p style={{ marginTop: 24, padding: "16px 0 0", borderTop: "1px solid #eee", color: "#888", fontSize: 13 }}>
              This Privacy Policy is effective as of May 1, 2026, and applies to all users of Zorix.
            </p>
          </Section>
        </div>
      </main>

      <footer style={{ textAlign: "center", color: "#aaa", fontSize: 13, padding: "0 0 32px" }}>
        &copy; 2026 Zorix – iGeek Tech. All rights reserved.
      </footer>
    </div>
  );
}
