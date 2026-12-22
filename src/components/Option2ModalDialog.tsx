import { ArrowLeft, ArrowRight, Check, Copy, Mail, Send, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AEGIS_CONTACT } from '../data/aegisClubData';
import type { Option2ModalPayload } from './Option2HeaderDock';

interface Option2ModalDialogProps {
  value: Option2ModalPayload;
  onClose: () => void;
  onChange: (next: Option2ModalPayload | null) => void;
}

export function Option2ModalDialog({
  value,
  onClose,
  onChange,
}: Option2ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { draft, member, event, award, list, i = 0 } = value;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (!el.open) {
      el.showModal();
    }
    document.documentElement.classList.add('locked');
    return () => {
      document.documentElement.classList.remove('locked');
      if (el.open) {
        el.close();
      }
    };
  }, []);

  const stepPhoto = (delta: number) => {
    if (!list || !list.length) return;
    onChange({ list, i: (i + delta + list.length) % list.length });
  };

  const formattedBody = `${message.trim()}\n\nName: ${name.trim()}\nEmail: ${email.trim()}`;
  const mailtoHref = `mailto:${AEGIS_CONTACT.email}?subject=${encodeURIComponent(
    draft ?? 'AEGIS Inquiry'
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleDraftSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setDraftPrepared(true);
    setCopied(false);
    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${AEGIS_CONTACT.email}\nSubject: ${draft ?? 'AEGIS Inquiry'}\n\n${formattedBody}`
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onKeyDown={(e) => {
        if (list && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
          stepPhoto(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
      aria-label={draft || 'Details'}
    >
      <article>
        <button
          type="button"
          aria-label="Close"
          className="close"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        {draft ? (
          draftPrepared ? (
            <div className="draft space-y-4">
              <small>DSCE / Cyber Security Club</small>
              <h3>Email Draft Ready</h3>
              <p>
                Your mail app has been prompted with a pre-filled draft to{' '}
                <strong>{AEGIS_CONTACT.email}</strong>. Send the draft from your mail app, or
                copy it below.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href={mailtoHref} className="cta">
                  <Mail size={17} /> Open email app
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-medium hover:border-[var(--primary)]"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Copied!' : 'Copy message'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDraftPrepared(false)}
                  className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm opacity-80 hover:border-[var(--primary)]"
                >
                  Edit draft
                </button>
              </div>
            </div>
          ) : (
            <form className="draft" onSubmit={handleDraftSubmit}>
              <small>DSCE / Cyber Security Club</small>
              <h3>{draft}</h3>
              <label>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label>
                {draft.startsWith('Join') ? 'Your year, department and interests' : 'Message'}
                <textarea
                  name="message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
              <button type="submit" className="cta">
                Open email draft <Send size={17} />
              </button>
              <p className="mt-4">
                Review and send in your email app, or email{' '}
                <a href={`mailto:${AEGIS_CONTACT.email}`} className="underline">
                  {AEGIS_CONTACT.email}
                </a>
                .
              </p>
            </form>
          )
        ) : list ? (
          <>
            <img alt={`Event photo ${i + 1}`} src={list[i]} draggable={false} />
            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => stepPhoto(-1)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--line)] px-3 py-2 hover:border-[var(--primary)]"
              >
                <ArrowLeft size={18} />
                <span>Prev</span>
              </button>
              <span className="font-mono text-sm">
                {i + 1} / {list.length}
              </span>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => stepPhoto(1)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--line)] px-3 py-2 hover:border-[var(--primary)]"
              >
                <span>Next</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </>
        ) : member ? (
          <>
            {member.imageUrl && (
              <img src={member.imageUrl} alt={member.name} draggable={false} />
            )}
            <h3>{member.name}</h3>
            <p className="mt-2 font-mono text-sm opacity-80">
              {[member.position, member.team, member.year && `${member.year} year`]
                .filter(Boolean)
                .join(' · ')}
            </p>
            {member.bio && !/^cooking\.*$/i.test(member.bio.trim()) && (
              <p className="mt-3 text-sm opacity-90">{member.bio}</p>
            )}
            {member.socialLinks && (
              <div className="mt-4 flex flex-wrap gap-4 font-mono text-sm underline underline-offset-4">
                {member.socialLinks.linkedin && (
                  <a
                    href={
                      member.socialLinks.linkedin.startsWith('http')
                        ? member.socialLinks.linkedin
                        : `https://${member.socialLinks.linkedin}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                )}
                {member.socialLinks.github && (
                  <a
                    href={
                      member.socialLinks.github.startsWith('http')
                        ? member.socialLinks.github
                        : `https://${member.socialLinks.github}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                )}
                {member.socialLinks.email && (
                  <a href={`mailto:${member.socialLinks.email}`}>Email</a>
                )}
              </div>
            )}
          </>
        ) : award ? (
          <>
            <img src={award.image} alt={award.title} draggable={false} />
            <h3>{award.title}</h3>
            <p className="mt-2 font-mono text-sm opacity-80">
              {award.rank} · {award.date}
            </p>
            <p className="mt-3 text-sm opacity-90">{award.description}</p>
            <p className="mt-3 font-mono text-xs opacity-75">{award.members.join(', ')}</p>
          </>
        ) : event ? (
          <>
            <img src={event.thumbnail} alt={event.title} draggable={false} />
            <h3>{event.title}</h3>
            <p className="mt-2 font-mono text-sm opacity-80">
              {event.date} · {event.duration} ·{' '}
              {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
            </p>
            <p className="mt-3 text-sm opacity-90">{event.description}</p>
            <p className="mt-2 font-mono text-xs opacity-75">{event.location}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {event.title.toUpperCase().includes('SANDBOX') && (
                <Link to="/projects" onClick={onClose} className="cta">
                  Featured Builds
                </Link>
              )}
              {event.ctaLink && (
                <a
                  href={event.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold underline underline-offset-4 hover:border-[var(--primary)]"
                >
                  {event.status === 'upcoming' ? 'Register on Devfolio' : 'View on Devfolio'}
                </a>
              )}
            </div>
          </>
        ) : null}
      </article>
    </dialog>
  );
}
