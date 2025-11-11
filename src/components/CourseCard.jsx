//CourseCard.jsx

export default function CourseCard({title, instructor, thumbnail, onSelect}){
    return(
        <div className="w-56 flex-shrink-0 bg-zinc-900 rounded-xl overflow-hidden shadow hover:shadow-lg transition flex flex-col">
            <img src={thumbnail || "/p1.png"} alt={title} className="h-32 w-full object-cover" />

            <div className="p-3 text-white flex flex-col flex-1">
                <div className="flex-1">
                    <h3 className="text-sm font-semibold line-clamp-2">{title}</h3>
                    <p className="text-xs text-zinc-400 mt-1">{instructor}</p>
                </div>

                {/* Button */}
                <div className="mt-2">
                    <button onClick={onSelect} className="mt-auto w-full bg-rose-600 hover:bg-rose-500 text-xs py-1.5 rounded-md">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
}