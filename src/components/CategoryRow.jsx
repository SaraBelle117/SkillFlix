//CategoryRow.jsx
import CourseCard from "./CourseCard.jsx";

export default function CategoryRow({ label, items}){
    if(!items?.length) return null;
    return(
        <section className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-3">{label}</h2>
            <div className="overflow-x-auto">
                <div className="flex gap-4 pr-4">
                    {items.map(c => (
                        <CourseCard key={c.id} {...c} />
                    ))}
                </div>
            </div>
        </section>
    );
}