"use client";

import { useGetDoctors } from "@/hooks/use-doctors";
import { useGetAppointments } from "@/hooks/use-appointment";
import { useUser } from "@clerk/nextjs";
import { SettingsIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import AdminStats from "./AdminStats";
import DoctorsManagement from "./DoctorsManagement";

function AdminDashboardClient() {
    const { user } = useUser();
    const { data: doctors = [], isLoading: doctorsLoading } = useGetDoctors();
    const { data: appointments = [], isLoading: appointmentsLoading } = useGetAppointments();

    // calculate stats from real data
    const stats = {
        totalDoctors: doctors.length,
        activeDoctors: doctors.filter((doc) => doc.isActive).length,
        totalAppointments: appointments.length,
        completedAppointments: appointments.filter((app) => app.status === "COMPLETED").length,
    };

    if (doctorsLoading || appointmentsLoading) return <p>LOADING...</p>;

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className="max-w-7xl mx-auto px-6 py-8 pt-24">
                {/* ADMIN WELCOME SECTION */}
                <div className="mb-12 flex items-center justify-between bg-gradient-to-br from-primary/10 via-primary/5 to-background rounded-3xl p-8 border border-primary/20">
                    <div>
                        <h1 className="text-4xl font-bold text-foreground mb-2">
                            Welcome back, {user?.firstName}!
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Here's what's happening with your clinic today.
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors">
                            <SettingsIcon className="h-5 w-5" />
                            Settings
                        </button>
                    </div>
                </div>

                {/* STATS SECTION */}
                <AdminStats
                    totalDoctors={stats.totalDoctors}
                    activeDoctors={stats.activeDoctors}
                    totalAppointments={stats.totalAppointments}
                    completedAppointments={stats.completedAppointments}
                />

                {/* DOCTORS MANAGEMENT SECTION */}
                <DoctorsManagement />
            </div>
        </div>
    );
}

export default AdminDashboardClient;