import React from 'react';
import { Link } from 'react-router-dom';
import Favicon from '../../public/favicon.png'
import authStore from '../store/authStore';
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentUser = authStore((state) => state.user);
  const supportEmail = currentUser?.email;

  return (
    <footer className="w-full border-t border-slate-800 bg-slate-900 font-sans text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Col 1 */}
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white transition "
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-white shadow-sm">
                 {/* header  icon */}
           <img src={Favicon} alt="" />
           {/* =============================== */}
              </span>
              <span className="text-lg font-semibold tracking-tight">
                HelpDesk
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Every issue, tracked and resolved.
            </p>
          </div>

          {/* Col 2: Product */}
          <div className="px-2 py-2">
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#" className="transition hover:text-indigo-400">
                  Tickets
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-indigo-400">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-indigo-400">
                  Reports
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="px-2 py-2">
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition hover:text-indigo-400">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-indigo-400">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/support" className="transition hover:text-indigo-400">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Get in touch */}
          <div className="px-2 py-2">
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {supportEmail && (
                <li>
                  <a
                    href={`mailto:${supportEmail}`}
                    className="inline-flex items-center gap-2.5 transition hover:text-indigo-400"
                  >
                    <FaEnvelope className="h-4 w-4 text-indigo-500" />
                    <span>{supportEmail}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 sm:flex-row">
          <p className="text-xs text-slate-400">
            © 2026 HelpDesk. Built with care.
          </p>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-indigo-500/50 hover:bg-indigo-600 hover:text-white"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-indigo-500/50 hover:bg-indigo-600 hover:text-white"
            >
              <FaTwitter className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-indigo-500/50 hover:bg-indigo-600 hover:text-white"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;