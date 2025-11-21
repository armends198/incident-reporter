import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

interface User {
    id: number;
    name: string;
}

interface Incident {
    id: number;
    title: string;
    status: string;
    priority: string;
    created_at: string;
    user: User;
}

interface Stats {
    total: number;
    pending: number;
    in_progress: number;
    resolved: number;
}

interface Props {
    stats: Stats;
    recentIncidents: Incident[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
];

export default function Dashboard({ stats, recentIncidents }: Props) {

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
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
            <Head title="Dashboard" />

            <div className="p-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                    Dashboard
                </h1>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    
                    {/* Total */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                                <svg className="w-6 h-6 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Total Incidents</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</p>
                            </div>
                        </div>
                    </div>

                    {/* Pending */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-full">
                                <svg className="w-6 h-6 text-orange-600 dark:text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Pending</p>
                                <p className="text-2xl font-bold text-orange-600">{stats.pending}</p>
                            </div>
                        </div>
                    </div>

                    {/* In Progress */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                                <svg className="w-6 h-6 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-500 dark:text-gray-400">In Progress</p>
                                <p className="text-2xl font-bold text-blue-600">{stats.in_progress}</p>
                            </div>
                        </div>
                    </div>

                    {/* Resolved */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
                                <svg className="w-6 h-6 text-green-600 dark:text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Resolved</p>
                                <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions & Recent Incidents */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Quick Actions */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                            Quick Actions
                        </h2>
                        <div className="space-y-3">
                            <Link
                                href="/incidents/create"
                                className="block w-full bg-blue-600 text-white text-center px-4 py-2 rounded-lg hover:bg-blue-700"
                            >
                                + Report New Incident
                            </Link>
                            <Link
                                href="/incidents"
                                className="block w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-center px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                            >
                                View All Incidents
                            </Link>
                            <Link
                                href="/pending-incidents"
                                className="block w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-center px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                            >
                                View Pending
                            </Link>
                        </div>
                    </div>

                    {/* Recent Incidents */}
                    <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                            Recent Incidents
                        </h2>
                        {recentIncidents.length === 0 ? (
                            <p className="text-gray-500 dark:text-gray-400">No incidents yet.</p>
                        ) : (
                            <div className="space-y-3">
                                {recentIncidents.map(incident => (
                                    <div key={incident.id} className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-3">
                                        <div>
                                            <Link 
                                                href={`/incidents/${incident.id}`}
                                                className="text-blue-600 hover:underline font-medium"
                                            >
                                                {incident.title}
                                            </Link>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                by {incident.user.name} • {formatDate(incident.created_at)}
                                            </p>
                                        </div>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(incident.status)}`}>
                                            {incident.status.replace('_', ' ')}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}