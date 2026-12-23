{/* ROLE LOGIC: protect route for admin only */}
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/header';
import Footer from '../../components/footer';
import {
  FaCheckCircle,
  FaClock,
  FaFolderOpen,
  FaTicketAlt,
  FaUser,
  FaUserShield,
} from 'react-icons/fa';

export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string | null;
  role: 'admin' | 'user';
}

export type TicketStatus =
  | 'Open'
  | 'In Progress'
  | 'On Hold'
  | 'Resolved'
  | 'Closed';

export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Ticket {
  id: number;
  ticketNumber: string;
  title: string;
  requesterName: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
}

export interface AgentSummaryItem {
  id: number;
  name: string;
  roleLabel: string;
  openTickets: number;
  avatar: string | null;
}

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

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  const [adminName] = useState<string>('Amara Okafor');
  const [adminEmail] = useState<string>('amara.okafor@helpdesk.local');
  // {/* TODO: user icon from Laravel upload */}
  const [adminAvatar] = useState<string | null>(null);
  const [adminAvatarError, setAdminAvatarError] = useState<boolean>(false);

  // {/* TODO: fetch stats from Laravel admin endpoints */}
  const [totalTickets] = useState<number>(128);
  const [openCount] = useState<number>(24);
  const [inProgressCount] = useState<number>(18);
  const [onHoldCount] = useState<number>(14);
  const [resolvedCount] = useState<number>(19);
  const [resolvedToday] = useState<number>(9);
  const [closedCount] = useState<number>(53);

  // {/* TODO: fetch stats from Laravel admin endpoints */}
  const [recentTickets] = useState<Ticket[]>([
    {
      id: 108,
      ticketNumber: '#TKT-2026-0108',
      title: 'Production webhook signature mismatch on retries',
      requesterName: 'Tunde Adeyemi',
      priority: 'Critical',
      status: 'Open',
      createdAt: 'Dec 23, 2026',
    },
    {
      id: 107,
      ticketNumber: '#TKT-2026-0107',
      title: 'VAT invoice PDF missing company registration ID',
      requesterName: 'Hannah Mensah',
      priority: 'High',
      status: 'In Progress',
      createdAt: 'Dec 23, 2026',
    },
    {
      id: 106,
      ticketNumber: '#TKT-2026-0106',
      title: 'SSO role mapping pending IT security sign-off',
      requesterName: 'David Eze',
      priority: 'Medium',
      status: 'On Hold',
      createdAt: 'Dec 22, 2026',
    },
    {
      id: 105,
      ticketNumber: '#TKT-2026-0105',
      title: 'Reset MFA device for suspended contractor',
      requesterName: 'Fatima Bello',
      priority: 'High',
      status: 'Resolved',
      createdAt: 'Dec 22, 2026',
    },
    {
      id: 104,
      ticketNumber: '#TKT-2026-0104',
      title: 'Export CSV truncates notes over 500 characters',
      requesterName: 'Samuel Boateng',
      priority: 'Low',
      status: 'In Progress',
      createdAt: 'Dec 21, 2026',
    },
    {
      id: 103,
      ticketNumber: '#TKT-2026-0103',
      title: 'Add secondary finance recipient to billing alerts',
      requesterName: 'Ngozi Nwosu',
      priority: 'Low',
      status: 'Closed',
      createdAt: 'Dec 20, 2026',
    },
  ]);

  // {/* TODO: fetch stats from Laravel admin endpoints */}
  const [agents] = useState<AgentSummaryItem[]>([
    {
      id: 11,
      name: 'Daniel Kalu',
      roleLabel: 'Senior Support Engineer',
      openTickets: 9,
      avatar: null,
    },
    {
      id: 12,
      name: 'Zainab Musa',
      roleLabel: 'Billing & Account Specialist',
      openTickets: 6,
      avatar: null,
    },
    {
      id: 13,
      name: 'Chidi Obi',
      roleLabel: 'Infrastructure Specialist',
      openTickets: 9,
      avatar: null,
    },
  ]);

  const barTotal =
    openCount + inProgressCount + onHoldCount + resolvedCount + closedCount || 1;

  const openPct = Math.round((openCount / barTotal) * 100);
  const inProgressPct = Math.round((inProgressCount / barTotal) * 100);
  const onHoldPct = Math.round((onHoldCount / barTotal) * 100);
  const resolvedPct = Math.round((resolvedCount / barTotal) * 100);
  const closedPct = Math.round((closedCount / barTotal) * 100);

  return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">

          <Header/>
       
    <div className="min-h-screen bg-slate-50 px-4 py-10 font-sans sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* 1. HEADER ROW */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              <FaUserShield className="h-3.5 w-3.5" />
              <span>Admin Overview</span>
            </div>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-2.5">
            {adminAvatar && !adminAvatarError ? (
              <img
                src={adminAvatar}
                alt={adminName}
                onError={() => setAdminAvatarError(true)}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white">
                <FaUser className="h-4 w-4" />
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {adminName}
              </p>
              <p className="truncate text-xs text-slate-500">{adminEmail}</p>
            </div>
          </div>
        </div>

        {/* 2. STAT CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div
            role="button"
            tabIndex={0}
            onClick={() => navigate('/myTickets')}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/my-tickets')}
            className="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Total Tickets
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <FaTicketAlt className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-slate-900">
              {totalTickets}
            </p>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => navigate('/myTickets')}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/my-tickets')}
            className="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">Open</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FaFolderOpen className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-blue-700">
              {openCount}
            </p>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => navigate('/myTickets')}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/my-tickets')}
            className="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                In Progress
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <FaClock className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-amber-700">
              {inProgressCount}
            </p>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => navigate('/myTickets')}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/my-tickets')}
            className="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Resolved Today
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FaCheckCircle className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-emerald-700">
              {resolvedToday}
            </p>
          </div>
        </div>

        {/* 3. STATUS OVERVIEW */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Status Overview
          </h2>
          <p className="text-xs text-slate-500">
            Share of tickets by status ({barTotal} tracked)
          </p>

          <div className="mt-5 flex h-4 w-full overflow-hidden rounded-full bg-slate-100">
            <div 
            style={{ width: `${openPct}%` }} className="bg-blue-500" />
            <div
              style={{ width: `${inProgressPct}%` }}
              className="bg-amber-500"
            />
            <div style={{ width: `${onHoldPct}%` }} className="bg-purple-500" />
            <div
              style={{ width: `${resolvedPct}%` }}
              className="bg-emerald-500"
            />
            <div style={{ width: `${closedPct}%` }} className="bg-slate-400" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs">
              <span className="flex items-center gap-2 font-medium text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                Open
              </span>
              <span className="font-semibold text-slate-900">{openPct}%</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs">
              <span className="flex items-center gap-2 font-medium text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                In Progress
              </span>
              <span className="font-semibold text-slate-900">
                {inProgressPct}%
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs">
              <span className="flex items-center gap-2 font-medium text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                On Hold
              </span>
              <span className="font-semibold text-slate-900">{onHoldPct}%</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs">
              <span className="flex items-center gap-2 font-medium text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Resolved
              </span>
              <span className="font-semibold text-slate-900">
                {resolvedPct}%
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs">
              <span className="flex items-center gap-2 font-medium text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                Closed
              </span>
              <span className="font-semibold text-slate-900">{closedPct}%</span>
            </div>
          </div>
        </div>

        {/* 4 & 5. RECENT TICKETS + AGENT SUMMARY */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm lg:col-span-8">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Tickets
              </h2>
              <span className="text-xs font-medium text-slate-400">
                Click a row to inspect
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3.5">Ticket #</th>
                    <th className="px-5 py-3.5">Title</th>
                    <th className="px-5 py-3.5">User</th>
                    <th className="px-5 py-3.5">Priority</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Created</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentTickets.map((ticket) => (
                    <tr
                      key={ticket.id}
                      onClick={() => navigate(`/tickets/${ticket.id}`)}
                      className="cursor-pointer transition hover:bg-indigo-50/50"
                    >
                      <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-indigo-600">
                        {ticket.ticketNumber}
                      </td>
                      <td className="max-w-xs truncate px-5 py-3.5 font-medium text-slate-900">
                        {ticket.title}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                        {ticket.requesterName}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${PRIORITY_DOT_CLASSES[ticket.priority]}`}
                          />
                          <span>{ticket.priority}</span>
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE_CLASSES[ticket.status]}`}
                        >
                          {ticket.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-slate-500">
                        {ticket.createdAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Agent Summary
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Active open ticket workload
            </p>

            <ul className="mt-5 space-y-3.5">
              {agents.map((agent) => (
                <li
                  key={agent.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition hover:border-indigo-200 hover:bg-white"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                      {agent.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {agent.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {agent.roleLabel}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                    {agent.openTickets} open
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
<Footer/>
     </div>
  );
};

export default AdminDashboard