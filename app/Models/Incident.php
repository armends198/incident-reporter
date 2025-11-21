<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Incident extends Model
{
    protected $fillable = [
        'user_id',
        'assigned_to',
        'title',
        'description',
        'category',
        'location',
        'priority',
        'status',
        'photo_path',
        'resolved_at',
    ];

    protected $casts = [
        'resolved_at' => 'datetime',
    ];

    // Who reported the incident
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    // Who is assigned to handle it
    public function assignedUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    // Comments on this incident
    public function comments(): HasMany
    {
        return $this->hasMany(IncidentComment::class);
    }
}