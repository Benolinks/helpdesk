import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Favicon from '../../public/favicon.png'
import api from '../services/authAxios';
import authStore from '../store/authStore';


import {
  ChevronDown,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

export interface TicketItem {
  id: number;
  subject: string;
  status: 'open' | 'pending' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
}

const Header: React.FC = () => {
  const navigate = useNavigate();
  const user = authStore((state) => state.user);
  const setUser = authStore((state) => state.setUser);

  const [tickets] = useState<TicketItem[]>([
    { id: 101, subject: 'VPN access expired', status: 'open', priority: 'high' },
    { id: 102, subject: 'Invoice discrepancy', status: 'pending', priority: 'medium' },
  ]);

  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);
  const auth =
    user?.isAuthenticated === true || user?.isAuthenticated === 'true';
  const authRole = user?.role ?? '';



  const profileAvatar =
    user?.profileAvatar ?? user?.user?.profileAvatar ?? null;

  useEffect(() => {
    if (user) return;

    let active = true;
    const restoreUser = async () => {
      try {
        const response = await api.get('/user');
        const restoredUser = response.data;
        const isAuthenticated =
          restoredUser.isAuthenticated === true ||
          restoredUser.isAuthenticated === 'true';

        if (active && isAuthenticated) {
          setUser(restoredUser);
        }
      } catch (error) {
        if (active) {
          console.error('Unable to check the authenticated user.', error);
        }
      }
    };

    void restoreUser();
    return () => {
      active = false;
    };
  }, [user, setUser]);

  const handleLogout = () => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    setUser(null);
    navigate('/logout');
  };

  const openTicketCount = tickets.filter((t) => t.status === 'open').length;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 font-sans shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LEFT: Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-xl py-1 text-slate-900 transition hover:opacity-90"
          onClick={() => {
            setIsDropdownOpen(false);
            setIsMobileMenuOpen(false);
          }}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 shadow-sm transition group-hover:text-white">
            {/* header  icon */}
           <img src={Favicon} alt="" />
           {/* =============================== */}
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            HelpDesk
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            to="/"
            className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
          >
            Home
          </Link>
          <Link
            to="/myTickets"
            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
          >
            <span>My Tickets</span>
            {openTicketCount > 0 && (
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-600">
                {openTicketCount}
              </span>
            )}
          </Link>
          <Link
            to="/createTicket"
            className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
          >
            New Ticket
          </Link>

          {auth && authRole.toLowerCase() === 'admin' && (
            <Link
              to="/adminDashboard"
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
            >
              Dashboard
            </Link>
          )}

          <div className="ml-2 flex items-center gap-2 border-l border-slate-200 pl-3">
            {!auth ? (
              <>
                <Link
                  to="/"
                  className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
                >
                  Register
                </Link>
              </>
            ) : user && (
              <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                aria-expanded={isDropdownOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1 pr-2.5 text-left shadow-sm transition hover:border-indigo-200 hover:bg-slate-50"
              >
                {profileAvatar && failedAvatar !== profileAvatar && (
                  <img
                    src={profileAvatar}
                    alt={user.name}
                    onError={() => setFailedAvatar(profileAvatar)}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                )}
                <ChevronDown
                  className={`h-4 w-4 text-slate-500 transition-transform ${
                    isDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg"
                >
                  <div className="border-b border-slate-100 px-3 py-2">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {user.email}
                    </p>
                  </div>
                  <div className="mt-1 flex flex-col gap-0.5">
                    <p
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
                    >
                      <span>{user.role}</span>
                    </p>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
              </div>
            )}
          </div>
        </nav>

        {/* MOBILE HAMBURGER */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-100 hover:text-indigo-600 md:hidden"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-slate-50/95 px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
            >
              Home
            </Link>
            <Link
              to="/myTickets"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
            >
              <span>My Tickets</span>
              {openTicketCount > 0 && (
                <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-600">
                  {openTicketCount}
                </span>
              )}
            </Link>
            <Link
              to="/createTicket"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
            >
              New Ticket
            </Link>

            {auth && authRole.toLowerCase() === 'admin' && (
              <Link
                to="/adminDashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
              >
                Dashboard 
              </Link>
            )}

            {!auth ? (
              <>
                <div className="my-1.5 border-t border-slate-100" />
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-xl bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
                >
                  Register
                </Link>
              </>
            ) : user && (
              <div className="mt-2 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center gap-3">
                  {profileAvatar && failedAvatar !== profileAvatar && (
                    <img
                      src={profileAvatar}
                      alt={user.name}
                      onError={() => setFailedAvatar(profileAvatar)}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex flex-col gap-1">
                  <p
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-indigo-600"
                  >
                    <span>{user.role}</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;