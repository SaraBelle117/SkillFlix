// Home.jsx (By Sara Theriault)
import React from 'react';
import courses from "../data/courses.json";
import CategoryRow from "./CategoryRow.jsx";

const order = ["Software Development", "AI & ML", "Theory of Computation"];

const groupByCategory = (list) =>
    list.reduce((acc, c) => {
        (acc[c.category] ||= []).push(c);
        return acc;
    }, {});

export default function Home () {
    const groups = groupByCategory(courses);

    return(
        <div className="text-white p-6">
            <h1 className="text-3xl font-bold mb-4">SkillFlix</h1>
            <p>Browse courses by category</p>

            {order.map(cat => (
                <CategoryRow key={cat} label={cat} items={groups[cat]} />
            ))}

            {Object.keys(groups)
            .filter(cat => !order.includes(cat))
            .map(cat => (
                <CategoryRow key={cat} label={cat} items={groups[cat]} />
            ))}
        </div>
    );
}