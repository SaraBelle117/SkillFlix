// EnrollmentForm.jsx (by Sara Theriault)
import {useEffect, useState, useMemo} from "react";
import {useParams, useNavigate, useLocation} from "react-router-dom";

export default function EnrollmentForm(){
    //form fields
    const [studentName, setStudentName] = useState("");
    const [email, setEmail] = useState("");
    const [major, setMajor] = useState("");
    const [year, setYear] = useState("");
    const [courseId, setCourseId] = useState("");
    const [phone, setPhone] = useState("");
    const [preferredTimes, setPreferredTimes] = useState("No preference");
    const [mode, setMode] = useState("");
    const [notes, setNotes] = useState("");

    //for form submission
    const [submitted, setSubmitted] = useState(false);
    const [confirmation, setConfirmation] = useState(null);

    //load courses from /public/data/courses.json
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [selectedCourse, setSelectedCourse] = useState(null);

    const {id} = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    // Capture course data passed from CourseDetails
    useEffect(() => {
        if (location.state?.course) {
            setSelectedCourse(location.state.course);
        }
    }, [location.state]);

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

    useEffect(() => {
        if(!id || !courses.length) return;
        const found = courses.find(c => c.id === id);
        if(found) setCourseId(found.id);
    }, [id, courses]);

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

        setConfirmation({ 
            studentName, 
            email, 
            major, 
            year, 
            courseId: selected.id, 
            courseTitle: selected.title, 
            phone,
            preferredTimes,
            notes,
            mode});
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

    function handleProceedToPayment(){
        if(!confirmation) return;
        const courseData = selectedCourse || byId[confirmation.courseId];
        navigate(`/course/${confirmation.courseId}/pay`, {
            state: {
                course: courseData,
                user: {
                    name: confirmation.studentName,
                    email: confirmation.email,
                },
                studentName: confirmation.studentName,
                email: confirmation.email,
                major: confirmation.major,
                year: confirmation.year,
                courseId: confirmation.courseId,
                courseTitle: confirmation.courseTitle,
                phone: confirmation.phone,
                preferredTimes: confirmation.preferredTimes,
                notes: confirmation.notes,
                mode: confirmation.mode
            },
        });
    }

    if(loading) return <div className="p-6 text-zinc-300">Loading...</div>;
    if(loadError) return <div className="p-6 text-red-400">Error: {loadError}</div>;

    // Upon completed form 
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
                                <div className="py-3 grid grid-cols-3 gap-4">
                                    <dt className="text-sm text-zinc-400">Delivery</dt>
                                    <dd className="col-span-2 text-sm text-white">{confirmation.mode}</dd>
                                </div>
                                <div className="py-3 grid grid-cols-3 gap-4">
                                    <dt className="text-sm text-zinc-400">Preferred times</dt>
                                    <dd className="col-span-2 text-sm text-white">{confirmation.preferredTimes || "—"}</dd>
                                </div>
                                <div className="py-3 grid grid-cols-3 gap-4">
                                    <dt className="text-sm text-zinc-400">Notes</dt>
                                    <dd className="col-span-2 text-sm text-white whitespace-pre-wrap">
                                    {confirmation.notes || "—"}
                                    </dd>
                                </div>
                            </dl>
                        </div> 
                        {/* Button */}
                        <div className="px-6 py-4 border-t border-zinc-800 flex justify-center gap-3">
                            <button type="button" className="bg-rose-500 hover:bg-rose-600 p-2 rounded font-semibold" onClick={handleBack}>
                                Back to form
                            </button>
                            <button type="button" className="bg-rose-500 hover:bg-rose-600 p-2 rounded font-semibold" onClick={handleProceedToPayment}>
                                Proceed to Payment
                            </button>
                        </div>
                </div>
            </div>
        );
    }

    // Enrollment Form
    return(
        <div className="p-6">
            <div className="w-full max-w-xl mx-auto bg-zinc-900/70 rounded-2xl shadow-lg">
                <div className="px-6 py-4 border-b border-zinc-800">
                    <h1 className="text-2xl font-bold text-center text-white mb-4">Enrollment Form</h1>
                </div>
            <form className="px-6 py-5 space-y-4" onSubmit={handleSubmit}>

                {/* Student info */}
                <div className="px-6">
                    <h2 className="text-lg font-semibold text-white mb-2">Student Information</h2>
                    <div className="border border-zinc-800 rounded-xl p-4 space-y-4">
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
                    Phone:
                    <input
                        type="tel"
                        name="phone"
                        className="input-field"
                        placeholder="(555) 555-5555"
                        value={phone}
                        onChange={handlePhoneChange} required></input>
                </label>
                </div>
                </div>

                {/* Course information*/}
                <div className="px-6 mt-6">
                    <h2 className="text-lg font-semibold text-white mb-2">Course Selection & Preferences</h2>
                    <div className="border border-zinc-800 rounded-xl space-y-4 p-4">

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
                Delivery preference:
                <select 
                    name="mode"
                    className="input-field"
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}>
                        <option>No preference</option>
                        <option>In-person</option>
                        <option>Online</option>
                    </select>
                </label>

                <label className="flex flex-col">
                Preferred class times (optional):
                <input
                    type="text"
                    name="preferredTimes"
                    placeholder="e.g., Weeknights after 6pm, Wed mornings"
                    className="input-field"
                    value={preferredTimes}
                    onChange={(e) => setPreferredTimes(e.target.value)}/>
                </label>

                <label className="flex flex-col">
                    Notes for the instructor (optional):
                    <textarea
                        name="notes"
                        rows={3}
                        className="input-field"
                        placeholder="Anything the instructor should know..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}/>
                </label>

                </div>
                </div>
                <button type="submit" className="bg-rose-500 hover:bg-rose-600 p-2 rounded font-semibold">
                    Submit
                </button>
            </form>
            </div>
        </div>
    );
}