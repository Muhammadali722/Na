// const Teachers = () => {
// 	return <div>Teachers</div>
// }

// export default Teachers
// Teachers.tsx
import { useEffect, useState } from "react";
import { instance } from "../../hooks"; // sizning Axios/HTTP config
import type { TeacherType } from "../../@types/TeacherType";
// import { data } from "react-router-dom";
// import { Input, Select } from "antd"; // Agar kerak bo'lsa
// yoki boshqa komponentlar: Eslatma, CreateCaption va hokazolarni import qiling

const TeachersPage = () => {
  const [teachers, setTeachers] = useState<TeacherType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    instance()
      .get("/teachers")
      .then((res) => {
        // API javobi to'g'ri formatda bo'lsa, quyidagicha ishlatish mumkin:
        setTeachers(res.data.data as TeacherType[]);
      })
      .catch((error) => {
        console.error("eror chiqdi", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  console.log( teachers );
  

  if (loading) {
    return <p>iltimos biroz kutib turing</p>;
  }

  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {teachers.map((teacher) => (
        <div
          key={teacher.id}
          className="p-4 bg-white rounded-lg shadow flex flex-col items-center gap-3"
        >
          {teacher.stack?.image && (
            <img
              src={teacher.stack.image}
              alt={`${teacher.name} ${teacher.surname}`}
              className="w-24 h-24 rounded-full object-cover mb-2"
            />
          )}
          <h3 className="text-lg font-semibold">
            {teacher.name} {teacher.surname}
          </h3>
          <p className="text-sm text-gray-500">{teacher.email}</p>
          <p className="text-sm">
            Yo’nalish: <span className="font-medium">{teacher.stack?.name}</span>
          </p>
          <p className="text-sm">
            Status: <span className="font-medium">{teacher.status?.name}</span>
          </p>
          <p className="text-sm">
            Hudud: <span className="font-medium">{teacher.region?.name}</span>
          </p>
          <p className="text-xs text-gray-600">Tajriba: {teacher.experience}</p>
        </div>
      ))}
    </div>
  );
};

export default TeachersPage;
