import Header from "./components/Components/Header";
import CourseCard from "./components/Components/CourseCard";
import Footer from "./components/Components/Footer";
import courses from "./data/courses";
import Stats from "./components/Components/Stats";
import "./app.css";
function App() {
  return (
    <>
      <Header />
      <main>
        <Stats courses={courses} />
        <div className="courses" id="courses">
          {courses.map((course) => {
            return <CourseCard {...course} key={course.id} />;
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
