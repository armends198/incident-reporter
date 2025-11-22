import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

interface Incident {
    id: number;
    title: string;
    status: string;
    created_at: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'employee';
    department: string | null;
    phone: string | null;
    is_active: boolean;
    created_at: string;
    incidents: Incident[];
}

interface Props {
    user: User;
}

export default function ShowUser({ user }: Props) {

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Users', href: '/users' },
        { title: user.name, href: `/users/${user.id}` },
    ];

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-orange-100 text-orange-800';
            case 'in_progress': return 'bg-blue-100 text-blue-800';
            case 'resolved': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={user.name} />

            <div className="p-6 max-w-4xl">
                
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {user.name}
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Member since {formatDate(user.created_at)}
                        </p>
                    </div>
                    <Link
                        href={`/users/${user.id}/edit`}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Edit User
                    </Link>
                </div>

                {/* Status Badges */}
                <div className="flex gap-3 mb-6">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        user.role === 'admin' 
                            ? 'bg-purple-100 text-purple-800' 
                            : 'bg-gray-100 text-gray-800'
                    }`}>
                        {user.role.toUpperCase()}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        user.is_active 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                    }`}>
                        {user.is_active ? 'ACTIVE' : 'INACTIVE'}
                    </span>
                </div>

                {/* User Details */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        User Details
                    </h2>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</h3>
                            <p className="text-gray-900 dark:text-gray-100">{user.email}</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</h3>
                            <p className="text-gray-900 dark:text-gray-100">{user.phone || 'Not provided'}</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Department</h3>
                            <p className="text-gray-900 dark:text-gray-100">{user.department || 'Not assigned'}</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Role</h3>
                            <p className="text-gray-900 dark:text-gray-100 capitalize">{user.role}</p>
                        </div>
                    </div>
                </div>

                {/* Recent Incidents */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Recent Incidents by {user.name}
                    </h2>

                    {user.incidents.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400">No incidents reported yet.</p>
                    ) : (
                        <div className="space-y-3">
                            {user.incidents.map(incident => (
                                <div key={incident.id} className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-3">
                                    <Link 
                                        href={`/incidents/${incident.id}`}
                                        className="text-blue-600 hover:underline"
                                    >
                                        {incident.title}
                                    </Link>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(incident.status)}`}>
                                        {incident.status.replace('_', ' ')}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Back Link */}
                <div className="mt-6">
                    <Link
                        href="/users"
                        className="text-blue-600 hover:underline"
                    >
                        ← Back to Users
                    </Link>
                </div>

            </div>
        </AppLayout>
    );
}