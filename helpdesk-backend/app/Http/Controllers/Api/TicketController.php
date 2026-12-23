<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $tickets = Ticket::query()
            ->where('user_id', $request->user()->getAuthIdentifier())
            ->latest()
            ->get()
            ->map(fn (Ticket $ticket) => $this->ticketData($ticket));

        return response()->json($tickets);
    }

    public function store(Request $request): JsonResponse
    {
        $creator = User::query()->findOrFail(
            $request->user()->getAuthIdentifier()
        );
        abort_unless(in_array($creator->role, ['admin', 'user'], true), 403);

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:120'],
            'category' => ['required', 'in:Technical,Billing,General,Account'],
            'priority' => ['required', 'in:Low,Medium,High,Critical'],
            'description' => ['required', 'string', 'min:20'],
            'attachment' => ['nullable', 'file', 'mimes:jpg,jpeg,png,pdf,txt,log', 'max:10240'],
        ]);

        $attachment = $request->file('attachment');
        $attachmentPath = $attachment?->store('tickets', 'public');

        $ticket = Ticket::create([
            'user_id' => $creator->getAuthIdentifier(),
            'created_by_role' => $creator->role,
            'title' => $validated['title'],
            'category' => $validated['category'],
            'status' => 'Open',
            'priority' => $validated['priority'],
            'description' => $validated['description'],
            'attachment_path' => $attachmentPath,
            'attachment_name' => $attachment?->getClientOriginalName(),
        ]);

        return response()->json($this->ticketData($ticket), 201);
    }

    /**
     * @return array<string, int|string|null>
     */
    private function ticketData(Ticket $ticket): array
    {
        return [
            'id' => $ticket->id,
            'createdByRole' => $ticket->created_by_role,
            'ticketNumber' => sprintf('TKT-%s-%04d', $ticket->created_at->format('Y'), $ticket->id),
            'title' => $ticket->title,
            'category' => $ticket->category,
            'status' => $ticket->status,
            'priority' => $ticket->priority,
            'description' => $ticket->description,
            'attachmentName' => $ticket->attachment_name,
            'createdAt' => $ticket->created_at->toISOString(),
        ];
    }
}
