import { useStudents } from "../../Context/context";
// import { StudentsType } from "../../@types/StudentsType";

export  interface StudentsType {
  id: number;
  name: string;
  surname: string;
  age: number;
  region: string;
  img: string;
}


const Students = () => {
  const { students } = useStudents();

  return (
    <div className="px-5 py-5">
      <h1 className="text-2xl font-bold mb-5">Students</h1>
      <ul className="flex flex-wrap gap-5">
        {students.map((student: StudentsType) => (
          <li
            key={student.id}
            className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center text-center w-[200px] h-[340px]"
          >
            <img
              src={student.img}
              alt={`${student.name} ${student.surname}`}
              className="w-32 h-32 rounded-full object-cover mb-4"
            />
            <h2 className="text-lg font-semibold">
              {student.name} {student.surname}
            </h2>
            <p className="text-gray-600">Age: {student.age}</p>
            <p className="text-gray-600">Region: {student.region}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Students;
