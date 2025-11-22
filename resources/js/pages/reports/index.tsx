import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Calendar, CalendarDays, CalendarRange, FileDown } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Reports', href: '/reports' },
];

export default function ReportsIndex() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Reports" />

            <div className="p-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                    Reports
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    
                    {/* Weekly Report */}
                    <Link
                        href="/reports/weekly"
                        className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
                    >
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                                <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                            </div>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 ml-4">
                                Weekly Report
                            </h2>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                            View incidents from the current week with statistics and breakdowns.
                        </p>
                    </Link>

                    {/* Monthly Report */}
                    <Link
                        href="/reports/monthly"
                        className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
                    >
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
                                <CalendarDays className="w-6 h-6 text-green-600 dark:text-green-300" />
                            </div>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 ml-4">
                                Monthly Report
                            </h2>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                            View incidents from the current month with daily breakdown.
                        </p>
                    </Link>

                    {/* Custom Report */}
                    <Link
                        href="/reports/custom"
                        className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
                    >
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
                                <CalendarRange className="w-6 h-6 text-purple-600 dark:text-purple-300" />
                            </div>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 ml-4">
                                Custom Report
                            </h2>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                            Generate a report for any custom date range you choose.
                        </p>
                    </Link>

                </div>
            </div>
        </AppLayout>
    );
}