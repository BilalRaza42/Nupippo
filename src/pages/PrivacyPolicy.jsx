import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="privacy-page">
      <div className="container">
        <article className="privacy-card">
          <Link to="/#home" className="back-link">← Back to home</Link>
          <h1>Privacy Policy</h1>
          <p className="privacy-updated">Last updated: 2-Dec-2026</p>

          <p>
            NUBIT SOFTWARE (PVT) LTD. creates NuPippo, a learning app for young children, and operates this website. We care about your family&apos;s privacy. This policy explains what information we collect, how we use it, and the choices you have.
          </p>

          <h2>1. Information we collect</h2>
          <h3>On this website</h3>
          <p>
            If you send us feedback through the feedback form, we collect what you type into it:
          </p>
          <ul>
            <li>Your name.</li>
            <li>Your email address.</li>
            <li>Whether you are a parent, teacher or other</li>
            <li>Your message</li>
          </ul>
          <p>
            Like most websites, our hosting provider may also automatically record basic technical information such as IP address, browser type and pages visited, to keep the site secure and working.
          </p>

          <h3>In the NuPippo app</h3>
          <p>
            NuPippo is designed for young children. We do not ask children for their name, email address, phone number, address or any other personal details, and we do not require an account to play.
          </p>

          <h2>2. How we use information</h2>
          <ul>
            <li>To read and respond to your feedback</li>
            <li>To improve NuPippo and this website</li>
            <li>To keep our website and app secure and working properly</li>
            <li>To follow the law when required</li>
          </ul>
          <p>We do not sell your personal information.</p>

          <h2>3. Children&apos;s privacy</h2>
          <p>
            NuPippo is made for children, but our website and feedback form are meant for parents, guardians and teachers. We do not knowingly collect personal information from children through the website. If you believe a child has sent us personal information, please contact us at [YOUR EMAIL] and we will delete it promptly.
          </p>

          <h2>4. Sharing of information</h2>
          <p>We only share information in these limited cases:</p>
          <ul>
            <li>Service providers that help us run the website and app (for example, hosting and Google Play). They may only use the information to provide their service to us.</li>
            <li>Legal reasons, if we are required by law or need to protect the safety of our users or our rights.</li>
          </ul>

          <h2>5. Google Play</h2>
          <p>
            The app is downloaded through Google Play. Google handles your download and account under its own privacy policy, which we do not control.
          </p>

          <h2>6. Data retention</h2>
          <p>
            We keep feedback only as long as needed to review it and improve our products, then delete it or remove personal details from it.
          </p>

          <h2>7. Security</h2>
          <p>
            We take reasonable steps to protect information we hold. However, no website or online service can be guaranteed to be 100% secure.
          </p>

          <h2>8. Your choices</h2>
          <p>
            You can ask us at any time to see, correct or delete the personal information you sent us. Parents and guardians can also ask us to delete any information relating to their child. Just email [YOUR EMAIL].
          </p>

          <h2>9. Links to other sites</h2>
          <p>
            Our website may link to other sites, such as Google Play. We are not responsible for their content or privacy practices.
          </p>

          <h2>10. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. When we do, we will change the &quot;Last updated&quot; date at the top of this page.
          </p>
        </article>
      </div>
    </main>
  )
}
