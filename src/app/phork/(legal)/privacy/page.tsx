import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Phork — Privacy Policy",
};

export default function PhorkPrivacyPolicy() {
  return (
    <>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="mt-1 text-muted">Phork — Effective Date: December 2, 2026</p>
      </header>

      <h2>1. Introduction</h2>
      <p>
        Americo LLC (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates the Phork mobile application
        (the &ldquo;App&rdquo;). This Privacy Policy explains how we handle your information when you use Phork.
      </p>
      <p>
        We are committed to protecting your privacy. Phork is designed to keep your data on your device and, if you
        choose, in backups stored in your personal iCloud Drive. The App does not connect to our servers, and we do not
        operate servers that receive your data.
      </p>

      <h2>2. Information We Collect</h2>

      <h3>Information You Create</h3>
      <p>Phork stores the data you create within the App, including:</p>
      <ul>
        <li>Voice memos you record, with their titles, dates, lengths, and waveforms</li>
        <li>Folders, favorites, and playback options for your memos</li>
        <li>
          Your settings, such as metronome tempo and beats per bar, tuner tuning and reference pitch, theremin sound
          and layout, and appearance
        </li>
      </ul>
      <p>This data is stored locally on your device.</p>

      <h3>Microphone</h3>
      <p>
        With your permission, Phork uses the microphone to tune your instrument and to record voice memos. The tuner
        analyzes sound as it arrives, on your device, and does not save it. Recordings are saved only when you record a
        memo, and they stay on your device. You can change or revoke microphone access at any time in iOS Settings →
        Privacy &amp; Security → Microphone → Phork.
      </p>

      <h3>Camera</h3>
      <p>
        With your permission, Phork uses the front camera to play the theremin. The App finds your hands in each video
        frame using Apple&rsquo;s on-device Vision framework and uses only their positions to shape the sound. Video is
        never recorded, saved, or sent anywhere, and it never leaves your device. You can change or revoke camera
        access at any time in iOS Settings → Privacy &amp; Security → Camera → Phork.
      </p>

      <h3>iCloud Backups</h3>
      <p>
        If you are signed into iCloud and choose to create a backup, Phork saves your memos, their audio, and your
        settings to the App&rsquo;s folder in your iCloud Drive so you can restore them later or on another device.
        Backups are stored and handled by Apple and are subject to Apple&rsquo;s Privacy Policy (
        <a href="https://www.apple.com/legal/privacy/">https://www.apple.com/legal/privacy/</a>). Americo LLC does not
        have access to your iCloud data.
      </p>

      <h3>Information We Do Not Collect</h3>
      <p>We do not collect, transmit, or store any of the following:</p>
      <ul>
        <li>Personal identifiers (name, email address, phone number)</li>
        <li>Audio, video, or images from your microphone or camera</li>
        <li>Location data</li>
        <li>Device identifiers or advertising IDs</li>
        <li>Usage analytics, crash reports, or behavioral data</li>
      </ul>
      <p>Phork does not use advertising, analytics, or tracking SDKs, and does not track you across apps or websites.</p>

      <h2>3. Purchases</h2>
      <p>
        Phork is free and has no in-app purchases. The App is distributed through the Apple App Store, and any
        information Apple collects when you download it is subject to Apple&rsquo;s Privacy Policy.
      </p>

      <h2>4. How We Use Your Information</h2>
      <p>
        Because your data remains on your device (or in your personal iCloud Drive), Americo LLC does not use your
        data for any purpose. We have no access to it. The App uses your data on your device only to provide its
        features, such as tuning, keeping time, recording and playing back memos, and playing the theremin.
      </p>

      <h2>5. Data Sharing and Disclosure</h2>
      <p>We do not sell, rent, or share your personal information with third parties. We have no user data to share.</p>
      <p>
        You may choose to share your own data, for example by sending a memo through the iOS share sheet. Anything you
        share this way goes only where you send it.
      </p>
      <p>The only third-party services involved in operating Phork are:</p>
      <ul>
        <li>Apple App Store — for app distribution</li>
        <li>Apple iCloud Drive — for optional backups, if you create them</li>
        <li>Apple Vision — for on-device hand tracking in the theremin</li>
      </ul>

      <h2>6. Data Retention and Deletion</h2>
      <p>
        Your data lives on your device and, if you create backups, in your iCloud Drive. You can delete your data at
        any time by:
      </p>
      <ul>
        <li>Deleting memos or folders within the App (deleted memos stay in Recently Deleted for 30 days unless you delete them sooner)</li>
        <li>Deleting backups from the App&rsquo;s backup screen or from iCloud Drive</li>
        <li>Uninstalling Phork from your device</li>
      </ul>
      <p>Americo LLC does not retain any copies of your data on external servers.</p>

      <h2>7. Children&rsquo;s Privacy</h2>
      <p>
        Phork is designed for users of all ages and is rated 4+ on the App Store. Because the App does not collect
        personal information from any user, it is compliant with the Children&rsquo;s Online Privacy Protection Act
        (COPPA) by default. If you are under 13, we encourage you to review this Privacy Policy with a parent or
        guardian.
      </p>

      <h2>8. Security</h2>
      <p>
        Because your data is stored locally on your device and optionally in your iCloud Drive, the security of your
        data depends primarily on your device passcode, Face ID/Touch ID settings, and your Apple Account security. We
        encourage you to use a strong passcode and enable two-factor authentication on your Apple Account.
      </p>

      <h2>9. Changes to This Privacy Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. When we do, we will update the effective date at the top
        of this page. We encourage you to review this policy periodically. Continued use of Phork after any changes
        constitutes your acceptance of the updated policy.
      </p>

      <h2>10. Contact Us</h2>
      <p>If you have any questions or concerns about this Privacy Policy, please contact us at:</p>
      <p>
        Americo LLC
        <br />
        <a href="mailto:support@michaelpace.dev">support@michaelpace.dev</a>
      </p>
    </>
  );
}
