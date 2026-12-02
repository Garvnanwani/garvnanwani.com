import emailjs from '@emailjs/browser'
import { type FormEvent, useRef, useState } from 'react'
import { HiOutlineMail } from 'react-icons/hi'
import Container from '@/components/Container'
import PageHeader from '@/components/PageHeader'
import { socials } from '@/lib/site'

const field =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-ink placeholder:text-muted transition-colors focus:border-accent focus:outline-none'
const fieldLabel = 'mb-2 block text-[0.95rem] font-medium'

type Status = 'idle' | 'sending' | 'sent' | 'error'
const buttonText: Record<Status, string> = {
  idle: 'Send Message 📨',
  sending: 'Sending',
  sent: 'Sent 🚀',
  error: 'Send Message 📨'
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const contact = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const params = {
      from_name: nameRef.current?.value ?? '',
      from_email: emailRef.current?.value ?? '',
      message: messageRef.current?.value ?? ''
    }
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAIL_JS_SERVICE ?? '',
        process.env.NEXT_PUBLIC_EMAIL_JS_TEMPLATE ?? '',
        params,
        { publicKey: process.env.NEXT_PUBLIC_EMAIL_JS_USER ?? '' }
      )
      setStatus('sent')
      // Only clear the form once the message actually went out.
      if (nameRef.current) nameRef.current.value = ''
      if (emailRef.current) emailRef.current.value = ''
      if (messageRef.current) messageRef.current.value = ''
    } catch (err) {
      console.log(err)
      setStatus('error')
    }
  }

  return (
    <Container
      title="Contact - Garv nanwani"
      description="Contact Garv nanwani over various social media platforms or message directly."
    >
      <PageHeader title="Contact Me" />
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-xl leading-relaxed text-muted">
            You can reach out to me anytime on my social media handles
          </p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {[
              ...socials,
              {
                label: 'Email',
                href: 'mailto:garvnawani88@gmail.com',
                icon: HiOutlineMail
              }
            ].map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-3.5 transition-colors hover:text-accent"
                >
                  <Icon
                    aria-hidden
                    className="h-5 w-5 text-muted group-hover:text-accent"
                  />
                  <span className="font-medium">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-7">
          <p className="font-serif text-xl leading-relaxed text-muted">
            Or send me a message directly
          </p>
          <form onSubmit={contact} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={fieldLabel}>
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  className={field}
                  ref={nameRef}
                />
              </div>
              <div>
                <label htmlFor="email" className={fieldLabel}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={field}
                  ref={emailRef}
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className={fieldLabel}>
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                required
                className={field}
                ref={messageRef}
              />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="rounded-full bg-ink px-7 py-3 font-medium text-bg transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60"
              >
                {buttonText[status]}
              </button>
              <p role="status" className="text-[0.95rem] text-muted">
                {status === 'error' &&
                  "Message didn't send. Try again, or email me directly."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </Container>
  )
}
