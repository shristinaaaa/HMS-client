
interface StatCardProps {
    title: string;
    value?: number;
    description?: string;
}

const StatCard = ({
    title,
    value,
    description
}: StatCardProps) => {

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            <p className="text-sm font-medium text-slate-500">
                {title}
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-800">
                {value ?? 0}
            </h2>

            {description && (
                <p className="mt-2 text-xs text-slate-400">
                    {description}
                </p>
            )}

        </div>
    );
};

export default StatCard;
