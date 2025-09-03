import CourseSignupForm from "../components/CourseSignupForm";

export default function Courses(params) {
    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-8">
                    <section className="">
                        <div>
                            <CourseSignupForm />
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
};
