
// Home.jsx (By Sara Theriault)
import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import CategoryRow from "./CategoryRow.jsx";

const order = ["Software Development", "Math", "AI & ML"];

const groupByCategory = (list) =>
    list.reduce((acc, c) => {
        (acc[c.category] ||= []).push(c);
        return acc;
    }, {});

export default function Home () {
    const [courses, setCourses] = useState(null);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        fetch("/data/courses.json")
            .then(r => { if (!r.ok) throw new Error("Failed to load courses"); return r.json(); })
            .then(setCourses)
            .catch(setError);
    }, []);

    if (error)   return <div className="text-red-400 p-6">Error: {error.message}</div>;
    if (!courses) return <div className="text-zinc-300 p-6">Loading…</div>;

    const groups = groupByCategory(courses);

    const handleSelect = (course) => navigate(`/course/${course.id}`);

    return (
        <div className="text-white p-6">
            <h1 className="text-3xl font-bold text-center mb-4">SkillFlix</h1>
            <p className="text-center text-rose-400">Browse courses by category</p>

            {order.map(cat => (
                <CategoryRow
                    key={cat}
                    label={cat}
                    items={groups[cat] || []}
                    onSelect={handleSelect}
                />
            ))}

            {Object.keys(groups).filter(cat => !order.includes(cat)).map(cat => (
                <CategoryRow
                    key={cat}
                    label={cat}
                    items={groups[cat]}
                    onSelect={handleSelect}
                />
            ))}
        </div>
    );
}
