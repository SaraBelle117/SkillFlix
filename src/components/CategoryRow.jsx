//CategoryRow.jsx
import React from "react";
import CourseCard from "./CourseCard.jsx";

export default function CategoryRow({ label, items = [], onSelect}){
    if(!items.length) return null;

    return(
        <section className="mt-6">
            <h2 className="text-xl font-semibold text-white mb-3">{label}</h2>
            <div className="overflow-x-auto">
                <div className="flex gap-4 pr-4">
                    {items.map(c => (
                        <CourseCard key={c.id} {...c} onSelect={() => onSelect(c)} />
                    ))}
                </div>
            </div>
        </section>
    );
}