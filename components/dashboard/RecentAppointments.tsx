
import { DashboardAppointment } from "@/types/dashboard.types";

interface RecentAppointmentsProps {
    appointments: DashboardAppointment[];
    role: "admin" | "doctor" | "patient" | "receptionist";
}

const RecentAppointments = ({
    appointments,
    role
}: RecentAppointmentsProps) => {

    const getNames = (appointment: DashboardAppointment) => {

        if (role === "patient") {
            return {
                name: appointment.doctorID?.userId?.full_name || "Unknown Doctor",
                label: "Doctor"
            };
        }

        return {
            name: appointment.patientID?.userId?.full_name || "Unknown Patient",
            label: "Patient"
        };
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5">

            <h2 className="mb-5 text-lg font-semibold text-slate-800">
                Recent Appointments
            </h2>

            {appointments.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">
                    No appointments found.
                </p>
            ) : (

                <div className="overflow-x-auto">

                    <table className="w-full text-left text-sm">

                        <thead>
                            <tr className="border-b text-slate-500">
                                <th className="pb-3">Name</th>
                                <th className="pb-3">Date</th>
                                <th className="pb-3">Time</th>
                                <th className="pb-3">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {appointments.map((appointment) => {

                                const person = getNames(appointment);

                                return (
                                    <tr
                                        key={appointment._id}
                                        className="border-b border-slate-100"
                                    >

                                        <td className="py-4">
                                            <p className="font-medium text-slate-700">
                                                {person.name}
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                {person.label}
                                            </p>
                                        </td>

                                        <td className="py-4 text-slate-600">
                                            {appointment.appointment_date
                                                ? new Date(appointment.appointment_date).toLocaleDateString()
                                                : "N/A"}
                                        </td>

                                        <td className="py-4 text-slate-600">
                                            {appointment.appointment_time || "N/A"}
                                        </td>

                                        <td className="py-4">
                                            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
                                                {appointment.status || "N/A"}
                                            </span>
                                        </td>

                                    </tr>
                                );
                            })}
                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
};

export default RecentAppointments;
