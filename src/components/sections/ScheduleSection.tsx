import { Link } from "react-router-dom";

const ScheduleSection = () => {
    const scheduleItems = [
        //{ time: "09:00 AM", event: "Registration & Welcome", path: "/registration" },
        { time: "10:00 AM", event: "Workshop 1", path: "/workshop-1" },
        { time: "11:30 AM", event: "Workshop 2", path: "/workshop-2" },
        { time: "02:00 PM", event: "Panel Discussion 1", path: "/panel-discussion-1" },
        { time: "03:30 PM", event: "Panel Discussion 2", path: "/panel-discussion-2" },
        //{ time: "05:00 PM", event: "Closing Remarks", path: "/closing-remarks" },
    ];

    return (
        <section id="schedule" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Event Schedule</h2>
                <div className="max-w-3xl mx-auto space-y-6">
                    {scheduleItems.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col md:flex-row items-center bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition"
                        >
                            <div className="md:w-1/4 font-bold text-amber-500 text-lg mb-2 md:mb-0">
                                {item.time}
                            </div>
                            <div className="md:w-3/4 text-lg font-medium">
                                {item.path ? (
                                    <Link to={item.path} className="text-gray-800 hover:text-amber-500 transition">
                                        {item.event}
                                    </Link>
                                ) : (
                                    <span className="text-gray-800">{item.event}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ScheduleSection;
