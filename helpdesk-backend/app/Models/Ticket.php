<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'user_id',
    'created_by_role',
    'title',
    'category',
    'status',
    'priority',
    'description',
    'attachment_path',
    'attachment_name',
])]
class Ticket extends Model
{
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
