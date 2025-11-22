import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { FormEvent } from 'react';

interface Category {
    id: number;
    name: string;
}

interface Location {
    id: number;
    name: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'employee';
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
    assigned_to: number | null;
}

interface Props {
    incident: Incident;
    categories: Category[];
    locations: Location[];
    users: User[];
}

export default function EditIncident({ incident, categories, locations, users }: Props) {

    const { auth } = usePage().props as any;
    const isAdmin = auth?.user?.role === 'admin';

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Incidents', href: '/incidents' },
        { title: 'Edit', href: `/incidents/${incident.id}/edit` },
    ];

    const { data, setData, post, processing, errors } = useForm({
        title: incident.title,
        description: incident.description,
        category: incident.category,
        location: incident.location,
        priority: incident.priority,
        status: incident.status,
        assigned_to: incident.assigned_to || '',
        photo: null as File | null,
        _method: 'PUT',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post(`/incidents/${incident.id}`);
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this incident?')) {
            router.delete(`/incidents/${incident.id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Incident" />

            <div className="p-6 max-w-2xl">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                    Edit Incident
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Title *
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                                       focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {errors.title && (
                            <p className="text-red-500 text-sm mt-1">{errors.title}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Description *
                        </label>
                        <textarea
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                                       focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {errors.description && (
                            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                        )}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Category *
                        </label>
                        <select
                            value={data.category}
                            onChange={e => setData('category', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                                       focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">Select a category</option>
                            {categories.map(category => (
                                <option key={category.id} value={category.name}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {errors.category && (
                            <p className="text-red-500 text-sm mt-1">{errors.category}</p>
                        )}
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Location *
                        </label>
                        <select
                            value={data.location}
                            onChange={e => setData('location', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                                       focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">Select a location</option>
                            {locations.map(location => (
                                <option key={location.id} value={location.name}>
                                    {location.name}
                                </option>
                            ))}
                        </select>
                        {errors.location && (
                            <p className="text-red-500 text-sm mt-1">{errors.location}</p>
                        )}
                    </div>

                    {/* Priority */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Priority *
                        </label>
                        <div className="flex gap-4">
                            {['low', 'medium', 'high'].map(priority => (
                                <label key={priority} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="priority"
                                        value={priority}
                                        checked={data.priority === priority}
                                        onChange={e => setData('priority', e.target.value as 'low' | 'medium' | 'high')}
                                        className="text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="text-gray-700 dark:text-gray-300 capitalize">
                                        {priority}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Status */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Status *
                        </label>
                        <select
                            value={data.status}
                            onChange={e => setData('status', e.target.value as 'pending' | 'in_progress' | 'resolved')}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                                       focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                        </select>
                    </div>

                    {/* Assign To (Admin Only) */}
                    {isAdmin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Assign To
                            </label>
                            <select
                                value={data.assigned_to}
                                onChange={e => setData('assigned_to', e.target.value ? Number(e.target.value) : '')}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                                           bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                                           focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">Not assigned</option>
                                {users.map(user => (
                                    <option key={user.id} value={user.id}>
                                        {user.name} ({user.role})
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Current Photo */}
                    {incident.photo_path && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Current Photo
                            </label>
                            <img 
                                src={`/storage/${incident.photo_path}`} 
                                alt="Current incident photo"
                                className="max-w-xs rounded-lg"
                            />
                        </div>
                    )}

                    {/* New Photo Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            {incident.photo_path ? 'Replace Photo' : 'Add Photo'} (optional)
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={e => setData('photo', e.target.files?.[0] || null)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-between pt-4">
                        <div className="flex gap-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 
                                           disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Saving...' : 'Save Changes'}
                            </button>
                            <Link
                                href={`/incidents/${incident.id}`}
                                className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 
                                           px-6 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                            >
                                Cancel
                            </Link>
                        </div>
                        <button
                            type="button"
                            onClick={handleDelete}
                            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
                        >
                            Delete
                        </button>
                    </div>

                </form>
            </div>
        </AppLayout>
    );
}