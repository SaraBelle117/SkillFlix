// EnrollmentForm.jsx (by Sara Theriault)
import {useEffect, useState, useMemo} from "react";

export default function EnrollmentForm(){
    //form fields
    const [studentName, setStudentName] = useState("");
    const [email, setEmail] = useState("");
    const [major, setMajor] = useState("");
    const [year, setYear] = useState("");
    const [courseId, setCourseId] = useState("");
    const [phone, setPhone] = useState("");

    //for form submission
    const [submitted, setSubmitted] = useState(false);
    const [confirmation, setConfirmation] = useState(false);

    //load courses from /public/data/courses.json
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        const ac = new AbortController();
        (async () => {
            try {
                setLoading(true);
                setLoadError("");
                const res = await fetch("/data/courses.json", { signal: ac.signal});

                if(!res.ok) throw new Error(`Http ${res.status}`);
                const json = await res.json();
                
                setCourses(Array.isArray(json) ? json : []);
            } catch (err){
                if(!ac.signal.aborted) setLoadError(String(err));
            } finally {
                if(!ac.signal.aborted) setLoading(false);
            }
        })();
        return () => ac.abort();
    }, []);

    //indicies & options
    const byId = useMemo(
        () => Object.fromEntries(courses.map(c => [c.id, c])),
        [courses]
    );
    
    //Formats course options as courseId - courseName
    const courseOptions = useMemo(
        () => [...courses]
            .sort((a, b) => a.id.localeCompare(b.id))
            .map(c => ({ value: c.id, label: `${c.id} - ${c.title}`})),
            [courses]
    );

    //validate form entries
    const emailValid = useMemo(
        () => /@iastate\.edu$/i.test(email.trim()),
         [email]);
    const phoneDigits = phone.replace(/\D/g, "");
    const phoneValid = phoneDigits.length === 10;
    const majorValid = useMemo(
        () => /^[A-Za-z][A-Za-z\s-]*$/.test(major.trim()), 
        [major]);

    const requiredFilled = 
    studentName.trim() && email.trim() && major.trim() && year.trim() && 
    courseId.trim() && phone.trim();

    const formValid = requiredFilled && emailValid && phoneValid  && majorValid;

    function handlePhoneChange(e) {
        //remove all non-digits
        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);

        //(xxx) xxx-xxxx
        let formatted = digits;
        if(digits.length > 3 && digits.length <= 6){
            formatted = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
        }
        else if (digits.length > 6){
            formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
        }
        setPhone(formatted);
    }


    function handleSubmit(e) {
        e.preventDefault();
        if(!formValid) return;

        const selected = byId[courseId];
        if(!selected) return;

        setConfirmation({ studentName, email, major, year, 
            courseId: selected.id, courseTitle: selected.title, phone});
        setSubmitted(true);

        setStudentName("");
        setEmail("");
        setMajor("");
        setYear("");
        setCourseId("");
        setPhone("");
    }

    function handleBack(){
        setSubmitted(false);
        setConfirmation(null);
    }

    {/* Upon completed form */}
    if(submitted && confirmation){
        return (
            <div className="min-h-[60vh] flex items-start justify-center p-6">
                <div className="w-full max-w-xl bg-zinc-900/70 rounded-2xl shadow-lg">
                    {/* Header */}
                    <div className="px-6 py-4 border-b border-zinc-800">
                        <h1 className="w-full max-w-xl text-2xl font-bold text-center mb-4">Enrollment Confirmation</h1>
                    </div>
                        {/* Body */}
                        <div className="px-6 py-4">
                            <dl className="divide-y divide-zinc-800">
                                <div className="py-3 grid grid-cols-3 gap-4">
                                    <dt className="text-sm text-zinc-400">Student</dt>
                                    <dd className="col-span-2 text-sm text-white">{confirmation.studentName}</dd>
                                </div>
                                <div className="py-3 grid grid-cols-3 gap-4">
                                    <dt className="text-sm text-zinc-400">Email</dt>
                                    <dd className="col-span-2 text-sm text-white">{confirmation.email}</dd>
                                </div>
                                <div className="py-3 grid grid-cols-3 gap-4">
                                    <dt className="text-sm text-zinc-400">Year</dt>
                                    <dd className="col-span-2 text-sm text-white">{confirmation.year}</dd>
                                </div>
                                <div className="py-3 grid grid-cols-3 gap-4">
                                    <dt className="text-sm text-zinc-400">Course</dt>
                                    <dd className="col-span-2 text-sm text-white">
                                        {confirmation.courseId} - {confirmation.courseTitle}
                                        </dd>
                                </div>
                                <div className="py-3 grid grid-cols-3 gap-4">
                                    <dt className="text-sm text-zinc-400">Phone</dt>
                                    <dd className="col-span-2 text-sm text-white">{confirmation.phone}</dd>
                                </div>
                            </dl>
                        </div> 
                        {/* Button */}
                        <div className="px-6 py-4 border-t border-zinc-800 flex justify-center">
                            <button className="bg-rose-500 hover:bg-rose-600 p-2 rounded font-semibold" 
                                onClick={handleBack}>Back to form
                            </button>
                        </div>
                </div>
            </div>
        );
    }

    {/* Enrollment Form*/}
    return(
        <div className="p-6">
            <div className="w-full max-w-xl mx-auto bg-zinc-900/70 rounded-2xl shadow-lg">
                <div className="px-6 py-4 border-b border-zinc-800">
                    <h1 className="text-2xl font-bold text-center text-white mb-4">Enrollment Form</h1>
                </div>
            <form className="px-6 py-5 space-y-4" onSubmit={handleSubmit}>
                {/* Student name */}
                <label className="flex flex-col gap-1">
                    Student name:
                    <input 
                        type="text" 
                        name="studentName"
                        className="input-field"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)} />
                </label>

                <label className="flex flex-col">
                    ISU Email:
                    <input 
                        type="email"
                        name="email" 
                        placeholder="netid@iastate.edu"
                        className="input-field"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} />
                </label>

                <label className="flex flex-col">
                    Major:
                    <input 
                        type="text"
                        name="major"
                        className="input-field"
                        value={major}
                        onChange={(e) => setMajor(e.target.value)} required /> 
                </label>

                <label className="flex flex-col">
                    Year in school:
                    <select 
                        name="year"
                        className="input-field"
                        value={year}
                        onChange={(e) => setYear(e.target.value)} required >
                        <option value="">-- Select year --</option>
                        <option value="Freshman">Freshman</option>
                        <option value="Sophomore">Sophomore</option>
                        <option value="Junior">Junior</option>
                        <option value="Senior">Senior</option>
                        <option value="Graduate student">Graduate student</option>
                    </select>
                </label>

                <label className="flex flex-col">
                    Course:
                    <select 
                        name="course"
                        className="input-field"
                        value={courseId}
                        onChange={(e) => setCourseId(e.target.value)}>
                        <option value="">-- Select a course --</option>
                        {courseOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </label>

                <label className="flex flex-col">
                    Phone:
                    <input
                        type="tel"
                        name="phone"
                        className="input-field"
                        placeholder="(555) 555-5555"
                        value={phone}
                        onChange={handlePhoneChange} required></input>
                </label>

                <button type="submit" className="bg-rose-500 hover:bg-rose-600 p-2 rounded font-semibold">
                    Submit
                </button>
            </form>
            </div>
        </div>
    );
}