import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaFlag,
  FaListUl,
  FaTicketAlt,
  FaUserCheck,
  FaBolt,
} from 'react-icons/fa';
import Header from '../components/header';
import Footer from '../components/footer';

export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string | null;
  role: 'admin' | 'user';
}

export interface Ticket {
  id: number;
  code: string;
  title: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High';
  assignee: string;
  updatedAt: string;
}

export interface StatItem {
  label: string;
  value: string;
}

const Home: React.FC = () => {
  const [featuredTicket] = useState<Ticket>({
    id: 408,
    code: 'HD-408',
    title: 'SSO callback timeout on production portal',
    status: 'In Progress',
    priority: 'High',
    assignee: 'Support Engineering',
    updatedAt: '4 mins ago',
  });

  const [stats] = useState<StatItem[]>([
    { label: 'Tickets Resolved', value: '1,240+' },
    { label: 'Avg. Response', value: '2h' },
    { label: 'Satisfaction', value: '98%' },
    { label: 'Active Users', value: '320+' },
  ]);

  return (

    
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* 1. HERO */}
      <Header/>
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-600">
              <FaTicketAlt className="h-3.5 w-3.5" />
              <span>HelpDesk Support Platform</span>
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Support that never loses track.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Centralize every incoming request, assign clear ownership, and keep
              customers informed from first reply to final resolution without
              spreadsheet chaos.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <span>Get Started</span>
                <FaArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/myTickets"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:bg-slate-50 hover:text-indigo-600"
              >
                <span>View Tickets</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            {/* {/* TODO: connect to Laravel API */}
            <div className="mx-auto max-w-md rotate-0 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/70 transition duration-300 hover:rotate-5 hover:shadow-2xl">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <FaTicketAlt className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {featuredTicket.code}
                    </p>
                    <p className="text-xs text-slate-500">
                      {featuredTicket.updatedAt}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                  {featuredTicket.status}
                </span>
              </div>

              <h2 className="mt-4 text-base font-semibold leading-snug text-slate-900">
                {featuredTicket.title}
              </h2>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600">
                  <FaFlag className="h-3 w-3" />
                  <span>{featuredTicket.priority} Priority</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <FaClock className="h-3.5 w-3.5 text-slate-400" />
                  <span>{featuredTicket.assignee}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Core Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Built for calm, accountable queues.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FaListUl className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900">
              Track Everything
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Keep every conversation, attachment, and internal note linked to a
              single ticket thread so nothing slips through.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FaFlag className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900">
              Priority &amp; Status
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Triage urgent incidents with clear priority flags and transparent
              lifecycle states across your whole team.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FaBolt className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900">
              Real-time Updates
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Surface fresh replies, reassignments, and SLA changes immediately
              so agents respond before queues pile up.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="border-y border-slate-200/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Workflow
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              How it works
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                  1
                </span>
                <FaTicketAlt className="h-4 w-4 text-indigo-600" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                Create
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Submit a ticket with category, priority, and context in seconds.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                  2
                </span>
                <FaUserCheck className="h-4 w-4 text-indigo-600" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                Agent Responds
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                An assigned specialist reviews logs, replies directly, and
                updates status.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                  3
                </span>
                <FaCheckCircle className="h-4 w-4 text-indigo-600" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                Resolved
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Confirm the fix, archive the thread, and preserve searchable
                resolution history.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STATS STRIP */}
      <section className="bg-indigo-950 text-white">
        {/* {/* TODO: connect to Laravel API */}
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-indigo-200">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-indigo-200/70 bg-white p-8 shadow-lg shadow-slate-200/60 md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Ready to streamline your support?
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Start tracking tickets with your team and connect directly to your
              Laravel backend when ready.
            </p>
          </div>
          <Link
            to="/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <span>Create free account</span>
            <FaArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
      <Footer/>
    </div>
  );
};


export default Home;