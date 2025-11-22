<?php

namespace App\Http\Controllers;

use App\Models\Incident;
use App\Models\IncidentCategory;
use App\Models\Location;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\User;


class IncidentController extends Controller
{

    // Dashboard with statistics
public function dashboard()
{
        /** @var \App\Models\User $user */
        $user = Auth::user();

        // Get statistics
        if ($user->isAdmin()) {
            $totalIncidents = Incident::count();
            $pendingIncidents = Incident::where('status', 'pending')->count();
            $inProgressIncidents = Incident::where('status', 'in_progress')->count();
            $resolvedIncidents = Incident::where('status', 'resolved')->count();
            $recentIncidents = Incident::with('user')->latest()->take(5)->get();
        } else {
            $totalIncidents = Incident::where('user_id', $user->id)->count();
            $pendingIncidents = Incident::where('user_id', $user->id)->where('status', 'pending')->count();
            $inProgressIncidents = Incident::where('user_id', $user->id)->where('status', 'in_progress')->count();
            $resolvedIncidents = Incident::where('user_id', $user->id)->where('status', 'resolved')->count();
            $recentIncidents = Incident::with('user')->where('user_id', $user->id)->latest()->take(5)->get();
        }

        return Inertia::render('dashboard', [
            'stats' => [
                'total' => $totalIncidents,
                'pending' => $pendingIncidents,
                'in_progress' => $inProgressIncidents,
                'resolved' => $resolvedIncidents,
            ],
            'recentIncidents' => $recentIncidents,
        ]);
    }
    // Show all incidents (Admin sees all, Employee sees own)
    public function index()
    {
        /** @var User $user */
            $user = Auth::user();

        if ($user->isAdmin()) {
            $incidents = Incident::with(['user', 'assignedUser'])
                ->latest()
                ->paginate(10);
        } else {
            $incidents = Incident::with(['user', 'assignedUser'])
                ->where('user_id', $user->id)
                ->latest()
                ->paginate(10);
        }

        return Inertia::render('incidents/index', [
            'incidents' => $incidents,
        ]);
    }

    // Show create form
    public function create()
    {
        $categories = IncidentCategory::where('is_active', true)->get();
        $locations = Location::where('is_active', true)->get();

        return Inertia::render('incidents/create', [
            'categories' => $categories,
            'locations' => $locations,
        ]);
    }

    // Store new incident
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string',
            'location' => 'required|string',
            'priority' => 'required|in:low,medium,high',
            'photo' => 'nullable|image|max:2048',
        ]);

        $validated['user_id'] = Auth::id();
        $validated['status'] = 'pending';

        // Handle photo upload
        if ($request->hasFile('photo')) {
            $validated['photo_path'] = $request->file('photo')->store('incidents', 'public');
        }

        Incident::create($validated);

        return redirect()->route('incidents.index')
            ->with('success', 'Incident reported successfully!');
    }

    // Show single incident
    public function show(Incident $incident)
    {
        $incident->load(['user', 'assignedUser', 'comments.user']);

        return Inertia::render('incidents/show', [
            'incident' => $incident,
            'auth' => [
                'user' => Auth::user(),
            ],
        ]);
    }
    
    // Show edit form
 // Show edit form
    public function edit(Incident $incident)
    {
        $categories = IncidentCategory::where('is_active', true)->get();
        $locations = Location::where('is_active', true)->get();
        $users = User::where('is_active', true)->get(); // Add this

        return Inertia::render('incidents/edit', [
            'incident' => $incident,
            'categories' => $categories,
            'locations' => $locations,
            'users' => $users, 
        ]);
    }
    // Update incident
    public function update(Request $request, Incident $incident)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string',
            'location' => 'required|string',
            'priority' => 'required|in:low,medium,high',
            'status' => 'required|in:pending,in_progress,resolved',
            'assigned_to' => 'nullable|exists:users,id',  // Add this
            'photo' => 'nullable|image|max:2048',
        ]);

        // Handle photo upload
        if ($request->hasFile('photo')) {
            $validated['photo_path'] = $request->file('photo')->store('incidents', 'public');
        }

        // Set resolved_at if status changed to resolved
        if ($validated['status'] === 'resolved' && $incident->status !== 'resolved') {
            $validated['resolved_at'] = now();
        }

        // Handle empty assigned_to
        if (empty($validated['assigned_to'])) {
            $validated['assigned_to'] = null;
        }

        $incident->update($validated);

        return redirect()->route('incidents.index')
            ->with('success', 'Incident updated successfully!');
    }
    // Delete incident
    public function destroy(Incident $incident)
    {
        $incident->delete();

        return redirect()->route('incidents.index')
            ->with('success', 'Incident deleted successfully!');
    }
        // Show only my incidents
    public function myIncidents()
    {
        $incidents = Incident::with(['user', 'assignedUser'])
            ->where('user_id', Auth::id())
            ->latest()
            ->paginate(10);

        return Inertia::render('incidents/my-incidents', [
            'incidents' => $incidents,
        ]);
    }

    // Show pending incidents
    public function pending()
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        $query = Incident::with(['user', 'assignedUser'])
            ->where('status', 'pending');

        // If not admin, only show own incidents
        if (!$user->isAdmin()) {
            $query->where('user_id', $user->id);
        }

        $incidents = $query->latest()->paginate(10);

        return Inertia::render('incidents/pending', [
            'incidents' => $incidents,
        ]);
    }

    // Show resolved incidents
    public function resolved()
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        $query = Incident::with(['user', 'assignedUser'])
            ->where('status', 'resolved');

        // If not admin, only show own incidents
        if (!$user->isAdmin()) {
            $query->where('user_id', $user->id);
        }

        $incidents = $query->latest()->paginate(10);

        return Inertia::render('incidents/resolved', [
            'incidents' => $incidents,
        ]);
    }
}
