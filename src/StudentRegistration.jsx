import { useState } from 'react';

export default function StudentRegistration() {
    const [name, setName] = useState('');
    const [course, setCourse] = useState('');
    const [students, setStudents] = useState([]);

    function handleRegister(e) {
        e.preventDefault();
        if (!name.trim() || !course.trim()) return;

        const newStudent = {
            id: Date.now(),
            name: name.trim(),
            course: course.trim(),
        };

        setStudents([...students, newStudent]);
        setName('');
        setCourse('');
    }

    function handleDelete(id) {
        setStudents(students.filter((student) => student.id !== id));
    }

    return (
        <section className="card">
            <h2>Student Registration App</h2>

            <form onSubmit={handleRegister} className="form-group">
                <input
                    type="text"
                    placeholder="Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Course (e.g., Web Development)"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                />
                <button type="submit" className="btn-primary">
                    Register Student
                </button>
            </form>

            <h3>Registered Students ({students.length})</h3>

            {students.length === 0 ? (
                <p className="empty-msg">No students registered yet.</p>
            ) : (
                <ul className="item-list">
                    {students.map((student) => (
                        <li key={student.id} className="list-item">
                            <div>
                                <strong>{student.name}</strong>
                                <span className="badge">{student.course}</span>
                            </div>
                            <button
                                type="button"
                                className="btn-danger"
                                onClick={() => handleDelete(student.id)}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}