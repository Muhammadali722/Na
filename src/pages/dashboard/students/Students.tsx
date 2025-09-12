// import { Input } from "antd"
// import { CustomTable, PageCaption } from "../../../components"
// import { useEffect, useState } from "react";
// import { instance } from "../../../hooks"; 
// import type { TeacherType } from "../../../@types/TeacherType";
// import { Button} from "antd";
// import { MoreOutlined } from "@ant-design/icons";
// // Muhammadal
// const Students = () => {
//   const [teachers, setTeachers] = useState<TeacherType[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     fetchTeachers();
//   }, []);

//   const fetchTeachers = () => {
//     setLoading(true);
//     instance().get("/students").then((res) => {
//         const teachersData = res.data.data.map((item: TeacherType, index: number) => ({
//           ...item,
//           key: index + 1,
//           stackName: item.stack?.name || "Noma'lum",
//           statusName: item.status?.name || "Noma'lum",
//           action: (
//             <Button size='large' icon={<MoreOutlined />} type='text'></Button>
//           )
//         }));
//         setTeachers(teachersData);
//       })
//       .catch((error) => {
//         console.error("Xatolik yuz berdi", error);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   };

//   // Search PArt
//   const filteredTeachers = teachers.filter(teacher =>
//     teacher.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     teacher.surname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     teacher.stackName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     teacher.statusName?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const columns = [
//     { title: "ID", dataIndex: "key" },
//     { title: "Ism", dataIndex: "name" },
//     { title: "Familiya", dataIndex: "surname" },
//     { title: "Yosh", dataIndex: "age" },
//     { title: "Ustozi", dataIndex: "teacher" },
//     { title: "Batafsil", dataIndex: "action" },
//   ];

//   if (loading) {
//     return <p>Iltimos, biroz kutib turing...</p>;
//   }

//   return (
//     <div className="p-5">
//       <PageCaption title="Ustozlar" count={filteredTeachers.length} />
//       <div className="mt-5 flex items-center gap-5">
//         <Input 
//           className="!w-[350px]" 
//           size="large" 
//           placeholder="Qidirish" 
//           allowClear
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>
//       <div className="mt-5">
//         <CustomTable columns={columns} data={filteredTeachers} />
//       </div>
//     </div>
//   );
// };

// export default Students;


import { Input, Button } from "antd"
import { CustomTable, PageCaption } from "../../../components"
import { useEffect, useState } from "react"
import { instance } from "../../../hooks"
import type { StudentType } from "../../../@types/StudentType"
import { MoreOutlined } from "@ant-design/icons"
import { useNavigate } from "react-router-dom"

const Students = () => {
  const navigate = useNavigate()
  const [students, setStudents] = useState<StudentType[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = () => {
    setLoading(true)
    instance()
      .get("/students")
      .then((res) => {
        const studentsData = res.data.data.map((item: StudentType, index: number) => ({
          ...item,
          key: index + 1,
          action: <Button onClick={() => navigate(`${item.id}`)} size="large" icon={<MoreOutlined />} type="text" />,
        }))
        setStudents(studentsData)
      })
      .catch((error) => {
        console.error("Xatolik yuz berdi", error)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  // Qidiruv
  const filteredStudents = students.filter((student) =>
    student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.surname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.phone?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const columns = [
    { title: "ID", dataIndex: "key" },
    { title: "Ism", dataIndex: "name" },
    { title: "Familiya", dataIndex: "surname" },
    { title: "Yosh", dataIndex: "age" },
    { title: "Telefon", dataIndex: "phone" },
    { title: "Email", dataIndex: "email" },
    { title: "Batafsil", dataIndex: "action" },
  ]

  if (loading) {
    return <p>Iltimos, biroz kutib turing...</p>
  }

  return (
    <div className="p-5">
      <PageCaption title="O‘quvchilar" count={filteredStudents.length} />
      <div className="mt-5 flex items-center gap-5">
        <Input
          className="!w-[350px]"
          size="large"
          placeholder="Qidirish"
          allowClear
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="mt-5">
        <CustomTable columns={columns} data={filteredStudents} />
      </div>
    </div>
  )
}

export default Students
