<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class IncidentComment extends Model
{
    protected $fillable = [
        'incident_id',
        'user_id',
        'comment',
    ];

    // Which incident this comment belongs to
    public function incident(): BelongsTo
    {
        return $this->belongsTo(Incident::class);
    }

    // Who wrote the comment
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}