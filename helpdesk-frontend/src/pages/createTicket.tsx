import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import  Header  from '../components/header';
import Footer from '../components/footer';
import ticketStore, { type TicketCategory, type TicketPriority } from '../store/ticket';
import {
  FaArrowLeft,
  FaCheckCircle,
  FaPaperclip,
  FaSpinner,
  FaTicketAlt,
  FaTimes,
  FaUpload,
} from 'react-icons/fa';

 const CreateTicket: React.FC = () => {
  const navigate = useNavigate();
  const createTicket = ticketStore((state) => state.createTicket);

  const [title, setTitle] = useState<string>('');
  const [category, setCategory] = useState<TicketCategory>('Technical');
  const [priority, setPriority] = useState<TicketPriority>('Medium');
  const [description, setDescription] = useState<string>('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [fileInputKey, setFileInputKey] = useState<number>(0);

  const [titleError, setTitleError] = useState<string>('');
  const [descriptionError, setDescriptionError] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [submitError, setSubmitError] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setAttachment(file);
  };

  const handleRemoveAttachment = () => {
    setAttachment(null);
    setFileInputKey((prev) => prev + 1);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    let nextTitleError = '';
    let nextDescriptionError = '';

    if (!trimmedTitle) {
      nextTitleError = 'Ticket title is required.';
    } else if (trimmedTitle.length > 120) {
      nextTitleError = 'Title must be 120 characters or fewer.';
    }

    if (!trimmedDescription) {
      nextDescriptionError = 'Description is required.';
    } else if (trimmedDescription.length < 20) {
      nextDescriptionError = 'Description must be at least 20 characters.';
    }

    setTitleError(nextTitleError);
    setDescriptionError(nextDescriptionError);

    if (nextTitleError || nextDescriptionError) {
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    try {
      const createdTicket = await createTicket({
        title: trimmedTitle,
        category,
        priority,
        description: trimmedDescription,
        attachment,
      });

      setSuccessMessage(`Ticket #${createdTicket.ticketNumber} created successfully!`);
      setTitle('');
      setCategory('Technical');
      setPriority('Medium');
      setDescription('');
      setAttachment(null);
      setFileInputKey((prev) => prev + 1);

      window.setTimeout(() => navigate('/myTickets'), 1000);
    } catch (error: unknown) {
      setSubmitError(
        error instanceof Error ? error.message : 'Ticket submission failed.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (

    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        <Header/>
    <div className="min-h-screen bg-slate-50 px-4 py-10 font-sans sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-5">
          <Link
            to="/myTickets"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-indigo-600"
          >
            <FaArrowLeft className="h-3.5 w-3.5" />
            <span>Back to My Tickets</span>
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/60 sm:p-8">
          <div className="mb-6 flex items-center gap-3.5 border-b border-slate-100 pb-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <FaTicketAlt className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Submit a new ticket
              </h1>
              <p className="mt-0.5 text-sm text-slate-500">
                Provide clear details so our support team can resolve it fast.
              </p>
            </div>
          </div>

          {successMessage && (
            <div
              role="status"
              className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
            >
              <FaCheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{successMessage}</span>
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
            >
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Title */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="ticket-title"
                  className="block text-sm font-medium text-slate-700"
                >
                  Title
                </label>
                <span
                  className={`text-xs font-medium ${
                    title.length > 120 ? 'text-rose-600' : 'text-slate-400'
                  }`}
                >
                  {title.length}/120
                </span>
              </div>
              <input
                id="ticket-title"
                name="title"
                type="text"
                maxLength={120}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (titleError) {
                    setTitleError('');
                  }
                }}
                placeholder="e.g., Unable to export monthly billing CSV"
                className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:outline-none focus:ring-2 ${
                  titleError
                    ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/20'
                }`}
              />
              {titleError && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {titleError}
                </p>
              )}
            </div>

            {/* Category & Priority */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="ticket-category"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Category
                </label>
                <select
                  id="ticket-category"
                  name="category"
                  value={category}
                  onChange={(e) =>
                  setCategory(e.target.value as TicketCategory)
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                >
                  <option value="Technical">Technical</option>
                  <option value="Billing">Billing</option>
                  <option value="General">General</option>
                  <option value="Account">Account</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="ticket-priority"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Priority
                </label>
                <select
                  id="ticket-priority"
                  name="priority"
                  value={priority}
                  onChange={(e) =>
                  setPriority(e.target.value as TicketPriority)
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="ticket-description"
                  className="block text-sm font-medium text-slate-700"
                >
                  Description
                </label>
                <span
                  className={`text-xs font-medium ${
                    description.trim().length < 20 && description.length > 0
                      ? 'text-amber-600'
                      : 'text-slate-400'
                  }`}
                >
                  {description.length} chars (min 20)
                </span>
              </div>
              <textarea
                id="ticket-description"
                name="description"
                rows={5}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (descriptionError) {
                    setDescriptionError('');
                  }
                }}
                placeholder="Describe what happened, steps to reproduce, and any error messages..."
                className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:outline-none focus:ring-2 ${
                  descriptionError
                    ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/20'
                }`}
              />
              {descriptionError && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {descriptionError}
                </p>
              )}
            </div>

            {/* Attachment */}
            <div>
              <label
                htmlFor="ticket-attachment"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Attachment (optional)
              </label>

              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4 transition hover:border-indigo-400">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label
                    htmlFor="ticket-attachment"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-indigo-600 hover:text-indigo-600"
                  >
                    <FaUpload className="h-3.5 w-3.5" />
                    <span>{attachment ? 'Replace file' : 'Choose file'}</span>
                  </label>
                  <input
                    key={fileInputKey}
                    id="ticket-attachment"
                    name="attachment"
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf,.txt,.log"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <span className="text-xs text-slate-400">
                    Screenshots, logs, or PDFs
                  </span>
                </div>

                {attachment && (
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <FaPaperclip className="h-4 w-4 shrink-0 text-indigo-600" />
                      <span className="truncate text-xs font-medium text-slate-700">
                        {attachment.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveAttachment}
                      aria-label="Remove attachment"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      <FaTimes className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <Link
                to="/myTickets"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="h-4 w-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>Submit Ticket</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
      <Footer/>
      </div>

  );
};

export default CreateTicket;