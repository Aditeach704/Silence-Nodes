import { ArrowLeft } from 'lucide-react';
import { PageId, TERMS_SECTIONS } from '../data/silencenodes';

interface TermsViewProps {
  onNavigate: (page: PageId) => void;
}

export function TermsView({ onNavigate }: TermsViewProps) {
  return (
    <div className="pb-20">
      <section className="pt-10 pb-8 bg-grid-blueprint border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold tracking-wider uppercase text-blue-600">
            Policies
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-tight leading-[1.1] text-slate-950">
            Terms of <span className="text-blue-600">Service.</span>
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Using SilenceNodes services means you agree to the operational policies below and all applicable local and international laws.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Sticky section directory */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
          <h2 className="font-display text-sm font-bold text-slate-950">
            Policy Directory
          </h2>
          <nav className="space-y-1.5" aria-label="Terms sections">
            {TERMS_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#terms-${sec.id}`}
                className="block py-1.5 text-sm text-slate-600 hover:text-blue-600 transition-colors"
              >
                {sec.title}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Contact Support</span>
            </button>
          </div>
        </aside>

        {/* Policy Clauses */}
        <div className="lg:col-span-8 space-y-6">
          {TERMS_SECTIONS.map((sec) => (
            <article
              key={sec.id}
              id={`terms-${sec.id}`}
              className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 space-y-2.5 scroll-mt-24"
            >
              <h3 className="font-display text-lg font-bold text-slate-950">
                {sec.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {sec.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
