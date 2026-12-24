
import AvailabilityForm from "@/components/forms/doctorAvailabilityForm";

const DoctorAvailabilityPage = () => {
    return (
        <div className="mx-auto max-w-5xl space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Manage Availability
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage your working days, appointment hours,
                    and special availability dates.
                </p>
            </div>

            <AvailabilityForm />

        </div>
    );
};

export default DoctorAvailabilityPage;
