
interface DashboardHeaderProps {
    title: string;
    description: string;
}

const DashboardHeader = ({
    title,
    description
}: DashboardHeaderProps) => {

    return (
        <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-800">
                {title}
            </h1>

            <p className="mt-1 text-sm text-slate-500">
                {description}
            </p>
        </div>
    );
};

export default DashboardHeader;
