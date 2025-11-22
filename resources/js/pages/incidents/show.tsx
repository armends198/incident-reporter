import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { FormEvent } from 'react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Comment {
    id: number;
    comment: string;
    created_at: string;
    user_id: number;
    user: User;
}

interface Incident {
    id: number;
    title: string;
    description: string;
    category: string;
    location: string;
    priority: 'low' | 'medium' | 'high';
    status: 'pending' | 'in_progress' | 'resolved';
    photo_path: string | null;
    created_at: string;
    resolved_at: string | null;
    user: User;
    assigned_user: User | null;
    comments: Comment[];
}

interface Props {
    incident: Incident;
    auth: {
        user: User;
    };
}

export default function ShowIncident({ incident, auth }: Props) {

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Incidents', href: '/incidents' },
        { title: incident.title, href: `/incidents/${incident.id}` },
    ];

    const { data, setData, post, processing, reset, errors } = useForm({
        comment: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post(`/incidents/${incident.id}/comments`, {
            onSuccess: () => reset(),
        });
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'bg-red-100 text-red-800';
            case 'medium': return 'bg-yellow-100 text-yellow-800';
            case 'low': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-orange-100 text-orange-800';
            case 'in_progress': return 'bg-blue-100 text-blue-800';
            case 'resolved': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={incident.title} />

            <div className="p-6 max-w-4xl">
                
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {incident.title}
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Reported by {incident.user.name} on {formatDate(incident.created_at)}
                        </p>
                    </div>
                    <Link
                        href={`/incidents/${incident.id}/edit`}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Edit Incident
                    </Link>
                </div>

                {/* Status Badges */}
                <div className="flex gap-3 mb-6">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(incident.priority)}`}>
                        {incident.priority.toUpperCase()} Priority
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(incident.status)}`}>
                        {incident.status.replace('_', ' ').toUpperCase()}
                    </span>
                </div>

                {/* Main Content */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
                    
                    {/* Description */}
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                            Description
                        </h2>
                        <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                            {incident.description}
                        </p>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Category</h3>
                            <p className="text-gray-900 dark:text-gray-100">{incident.category}</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</h3>
                            <p className="text-gray-900 dark:text-gray-100">{incident.location}</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Assigned To</h3>
                            <p className="text-gray-900 dark:text-gray-100">
                                {incident.assigned_user ? incident.assigned_user.name : 'Not assigned'}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Resolved At</h3>
                            <p className="text-gray-900 dark:text-gray-100">
                                {incident.resolved_at ? formatDate(incident.resolved_at) : 'Not resolved'}
                            </p>
                        </div>
                    </div>

                    {/* Photo */}
                    {incident.photo_path && (
                        <div className="mt-6">
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Photo</h3>
                            <img 
                                src={`/storage/${incident.photo_path}`} 
                                alt="Incident photo"
                                className="max-w-md rounded-lg"
                            />
                        </div>
                    )}
                </div>

                {/* Comments Section */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Comments ({incident.comments.length})
                    </h2>

                    {/* Add Comment Form */}
                    <form onSubmit={handleSubmit} className="mb-6">
                        <textarea
                            value={data.comment}
                            onChange={e => setData('comment', e.target.value)}
                            rows={3}
                            placeholder="Add a comment..."
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                                       bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                                       focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {errors.comment && (
                            <p className="text-red-500 text-sm mt-1">{errors.comment}</p>
                        )}
                        <div className="mt-2">
                            <button
                                type="submit"
                                disabled={processing || !data.comment.trim()}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 
                                           disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Posting...' : 'Post Comment'}
                            </button>
                        </div>
                    </form>

                    {/* Comments List */}
                    {incident.comments.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400">No comments yet. Be the first to comment!</p>
                    ) : (
                        <div className="space-y-4">
                            {incident.comments.map(comment => (
                                <div key={comment.id} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-medium text-gray-900 dark:text-gray-100">
                                            {comment.user.name}
                                        </span>
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm text-gray-500 dark:text-gray-400">
                                                {formatDate(comment.created_at)}
                                            </span>
                                            {(comment.user_id === auth.user.id) && (
                                                <Link
                                                    href={`/comments/${comment.id}`}
                                                    method="delete"
                                                    as="button"
                                                    className="text-red-600 hover:underline text-sm"
                                                >
                                                    Delete
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                    <p className="text-gray-700 dark:text-gray-300">{comment.comment}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Back Link */}
                <div className="mt-6">
                    <Link
                        href="/incidents"
                        className="text-blue-600 hover:underline"
                    >
                        ← Back to Incidents
                    </Link>
                </div>

            </div>
        </AppLayout>
    );
}