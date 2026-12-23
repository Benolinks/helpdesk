import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/header';
import Footer from '../components/footer';
import ticketStore, {
  type TicketPriority,
  type TicketStatus,
} from '../store/ticket';
import {
  FaCalendarAlt,
  FaInbox,
  FaPlus,
  FaSearch,
  FaTag,
  FaTicketAlt,
} from 'react-icons/fa';

const STATUS_FILTERS: Array<'All' | TicketStatus> = [
  'All',
  'Open',
  'In Progress',
  'On Hold',
  'Resolved',
  'Closed',
];

const STATUS_BADGE_CLASSES: Record<TicketStatus, string> = {
  Open: 'bg-blue-50 text-blue-700 border-blue-200',
  'In Progress': 'bg-amber-50 text-amber-700 border-amber-200',
  'On Hold': 'bg-purple-50 text-purple-700 border-purple-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Closed: 'bg-slate-100 text-slate-700 border-slate-200',
};

const PRIORITY_DOT_CLASSES: Record<TicketPriority, string> = {
  Low: 'bg-slate-400',
  Medium: 'bg-sky-500',
  High: 'bg-amber-500',
  Critical: 'bg-rose-600',
};

const MyTickets: React.FC = () => {
  const navigate = useNavigate();
  const tickets = ticketStore((state) => state.tickets);
  const isLoading = ticketStore((state) => state.isLoading);
  const fetchTickets = ticketStore((state) => state.fetchTickets);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<'All' | TicketStatus>(
    'All'
  );
  const [loadError, setLoadError] = useState<string>('');

  useEffect(() => {
    let active = true;
    fetchTickets().catch((error: unknown) => {
      if (active) {
        setLoadError(
          error instanceof Error ? error.message : 'Unable to load tickets.'
        );
      }
    });

    return () => {
      active = false;
    };
  }, [fetchTickets]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus =
      selectedStatus === 'All' || ticket.status === selectedStatus;
    const matchesSearch =
      !normalizedQuery ||
      ticket.title.toLowerCase().includes(normalizedQuery) ||
      ticket.ticketNumber.toLowerCase().includes(normalizedQuery);
    return matchesStatus && matchesSearch;
  });

  return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">


     
        <Header/>
    <div className="min-h-screen bg-slate-50 px-4 py-10 font-sans sm:px-6 lg:px-8">

      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              My Tickets
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track your submitted requests, priorities, and resolution status.
            </p>
          </div>
          <Link
            to="/createTicket"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <FaPlus className="h-3.5 w-3.5" />
            <span>New Ticket</span>
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
          <div className="relative">
            <FaSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ticket title or number (e.g. #TKT-2026-0042)..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {STATUS_FILTERS.map((status) => {
              const isActive = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-600'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ticket List or Empty State */}
        {isLoading ? (
          <p className="mt-6 text-center text-sm text-slate-500">Loading tickets...</p>
        ) : loadError ? (
          <p role="alert" className="mt-6 text-center text-sm text-rose-600">
            {loadError}
          </p>
        ) : filteredTickets.length > 0 ? (
          <div className="mt-6 space-y-3">
            {filteredTickets.map((ticket) => (
              <div
                key={ticket.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/tickets/${ticket.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/tickets/${ticket.id}`);
                  }
                }}
                className="group cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-indigo-600">
                        <FaTicketAlt className="h-3.5 w-3.5" />
                        <span>{ticket.ticketNumber}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                        <FaTag className="h-3 w-3 text-slate-400" />
                        <span>{ticket.category}</span>
                      </span>
                      <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-medium capitalize text-indigo-700">
                        Created by: {ticket.createdByRole}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <FaCalendarAlt className="h-3 w-3 text-slate-400" />
                        <span>
                          {new Date(ticket.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: '2-digit',
                            year: 'numeric',
                          })}
                        </span>
                      </span>
                    </div>

                    <h2 className="mt-2 truncate text-base font-semibold text-slate-900 transition group-hover:text-indigo-600">
                      {ticket.title}
                    </h2>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${PRIORITY_DOT_CLASSES[ticket.priority]}`}
                      />
                      <span>{ticket.priority}</span>
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_BADGE_CLASSES[ticket.status]}`}
                    >
                      {ticket.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <FaInbox className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">
              No tickets yet
            </h2>
            <p className="mx-auto mt-1.5 max-w-sm text-sm text-slate-500">
              {normalizedQuery || selectedStatus !== 'All'
                ? 'No tickets match your current search or filter criteria.'
                : 'Submit a support request to start tracking responses from our team.'}
            </p>
            <Link
              to="/createTicket"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <FaPlus className="h-3.5 w-3.5" />
              <span>Create your first ticket</span>
            </Link>
          </div>
        )}
      </div>
      </div>
      <Footer/>
    </div>

  );
};

export default MyTickets;