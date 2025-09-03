export default function StudentDashboard() {
    return (
        <div className="container">
            <h2> My Courses</h2>

            <div className="table table-striped">
                <thead>
                    <tr>
                        <th>Course</th>
                        <th>Date</th>
                        <th>Receipt</th>
                    </tr>
                </thead>

                <tbody>
                    {Regs.map(r => (<tr key={r.id}>
                        <td> {r.course.title} </td>
                        <td> {new Date(r.created_at).toLocaleDateString()} </td>
                        <td> <a href={`http://localhost:8000/api/registration/${r.id}/receipt`}
                        target="_blank" rel="noreferrer">Download PDFL</a> </td>
                    </tr>))}
                </tbody>
            </div>
        </div>
    )
};
