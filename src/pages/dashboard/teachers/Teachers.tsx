import { useEffect, useState } from "react";
import { instance } from "../../../hooks"; 
import type { TeacherType } from "../../../@types/TeacherType";
import { CustomTable, PageCaption } from "../../../components";
import { Button, Input } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const TeachersPage = () => {
  const navigate = useNavigate()
  const [teachers, setTeachers] = useState<TeacherType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchTeachers();
  }, []);
  const fetchTeachers = () => {
    setLoading(true);
    instance().get("/teachers").then((res) => {
        const teachersData = res.data.data.map((item: TeacherType, index: number) => ({
          ...item,
          key: index + 1,
          stackName: item.stack?.name || "Noma'lum",
          statusName: item.status?.name || "Noma'lum",
          action: (
            // juda ,juda kerakli joy
            <Button onClick={() => navigate(`${item.id}`)} size='large' icon={<MoreOutlined />} type='text'></Button>
          )
        }));
        setTeachers(teachersData);
      })
      .catch((error) => {
        console.error("Xatolik yuz berdi", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Search PArt
  const filteredTeachers = teachers.filter(teacher =>
    teacher.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.surname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.stackName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.statusName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns   = [
    { title: "ID", dataIndex: "key" },
    { title: "Ism", dataIndex: "name" },
    { title: "Familiya", dataIndex: "surname" },
    { title: "Yo'nalish", dataIndex: "stackName" },
    { title: "Lavozim", dataIndex: "statusName" },
    { title: "Batafsil", dataIndex: "action" },
    { pageSize: 20 }
  ];
// Muhammadali
  if (loading) {
    return <p>Iltimos, biroz kutib turing...</p>;
  }

  return (
    <div className="p-5">
      <PageCaption title="Ustozlar" count={filteredTeachers.length} />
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
        <CustomTable columns={columns} data={filteredTeachers} pageSize={10} />
      </div>
    </div>
  );
};

export default TeachersPage;