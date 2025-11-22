<?php

namespace App\Http\Controllers;

use App\Models\Incident;
use App\Models\IncidentComment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class IncidentCommentController extends Controller
{
    // Store new comment
    public function store(Request $request, Incident $incident)
    {
        $validated = $request->validate([
            'comment' => 'required|string|max:1000',
        ]);

        $incident->comments()->create([
            'user_id' => Auth::id(),
            'comment' => $validated['comment'],
        ]);

        return redirect()->back()
            ->with('success', 'Comment added successfully!');
    }

    // Delete comment
    public function destroy(IncidentComment $comment)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        // Only allow deletion by comment owner or admin
        if ($comment->user_id !== $user->id && !$user->isAdmin()) {
            return redirect()->back()
                ->with('error', 'You cannot delete this comment.');
        }

        $comment->delete();

        return redirect()->back()
            ->with('success', 'Comment deleted successfully!');
    }
}