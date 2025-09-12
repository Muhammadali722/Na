
// import { useEffect, useState } from "react"
// import { useNavigate, useParams } from "react-router-dom"
// import { instance } from "../../../hooks"
// import { Card, Descriptions, Spin } from "antd"
// import { PageCaption, CustomTable } from "../../../components"
// import type { GroupsType } from "../../../@types/GroupType"
// import type { StudentType } from "../../../@types/StudentType"
// import { ArrowLeftOutlined } from "@ant-design/icons"


// const GroupMore = () => {
//   const navigate = useNavigate()
//   const { id } = useParams<{ id: string }>()
//   const [group, setGroup] = useState<GroupsType | null>(null)
//   const [loading, setLoading] = useState<boolean>(true)

//   // table uchun students (agar backend shu group ichidagi studentlarni qaytarsa)
//   const [students, setStudents] = useState< StudentType[]>([])

//   useEffect(() => {
//     if (!id) return
//     setLoading(true)
//     instance()
//       .get(`/groups/${id}`)
//       .then((res) => {
//         setGroup(res.data)
//         setStudents(
//           res.data.students?.map((st: any, idx: number) => ({
//             key: idx + 1,
//             name: st.name,
//             surname: st.surname,
//             age: st.age,
//             region: st.region?.name,
//           })) || []
//         )
//       })
//       .finally(() => setLoading(false))
//   }, [id])

//   if (loading) return <Spin size="large" className="flex justify-center mt-10" />

//   if (!group) return <p className="p-5">Guruh topilmadi ❌</p>

//   const studentColumns = [
//     { title: "ID", dataIndex: "key" },
//     { title: "Ism", dataIndex: "name" },
//     { title: "Familiya", dataIndex: "surname" },
//     { title: "Yosh", dataIndex: "age" },
//     { title: "Hudud", dataIndex: "region" },
//   ]

//   return (
//     <div className="p-5 flex flex-col gap-5">
//       <PageCaption count={1} title={`Guruh: ${group.name}`} />
      

//       <Card   title="Guruh haqida" bordered >
//   <div className="grid grid-cols-2 gap-4">
//     <div className="flex flex-col gap-2">
//       <p>
//         <span className="font-semibold">Guruh nomi:</span> {group.name}
//       </p>
//       <p>
//         <span className="font-semibold">Xona:</span> {group.room?.name}
//       </p>
//       <p>
//         <span className="font-semibold">Yo‘nalish:</span> {group.stack?.name}
//       </p>
//     </div>
//     <div className="flex flex-col gap-2">
//       <p>
//         <span className="font-semibold">Asosiy ustoz:</span>{" "}
//         {group.mainTeacher?.name} {group.mainTeacher?.surname}
//       </p>
//       <p>
//         <span className="font-semibold">Qo‘llab-quvvatlovchi ustoz:</span>{" "}
//         {group.supportTeacher?.name} {group.supportTeacher?.surname}
//       </p>
//     </div>
//   </div>
// </Card>

       

//       <Card title="Talabalar ro‘yxati">
//         <CustomTable columns={studentColumns} data={students} />
//       </Card>
//     </div>
//   )
// }

// export default GroupMore



import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { instance } from "../../../hooks"
import { Card, Select, Input, Button, Spin } from "antd"
import { PageCaption, CustomTable } from "../../../components"
import type { GroupsType } from "../../../@types/GroupType"
import type { StudentType } from "../../../@types/StudentType"
import type { TeacherType } from "../../../@types/TeacherType"
import { ArrowLeftOutlined } from "@ant-design/icons"
import { toast } from "react-toastify"

const GroupMore = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [group, setGroup] = useState<GroupsType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [students, setStudents] = useState<StudentType[]>([])
  const [teachers, setTeachers] = useState<{ label: string; value: string }[]>([])
  const [editMode, setEditMode] = useState(false)

  // form uchun
  const [name, setName] = useState("")
  const [roomName, setRoomName] = useState("")
  const [mainTeacherId, setMainTeacherId] = useState<string>("")
  const [supportTeacherId, setSupportTeacherId] = useState<string>("")

  // groupni olish
  useEffect(() => {
    if (!id) return
    setLoading(true)
    instance()
      .get(`/groups/${id}`)
      .then((res) => {
        const g = res.data
        setGroup(g)
        setStudents(
          g.students?.map((st: any, idx: number) => ({
            key: idx + 1,
            name: st.name,
            surname: st.surname,
            age: st.age,
            region: st.region?.name,
          })) || []
        )

        setName(g.name || "")
        setRoomName(g.room?.name || "")
        setMainTeacherId(g.mainTeacher?.id || "")
        setSupportTeacherId(g.supportTeacher?.id || "")
      })
      .finally(() => setLoading(false))
  }, [id])

  // teachersni olish
  useEffect(() => {
    instance()
      .get("/teachers")
      .then((res) => {
        setTeachers(
          res.data.data.map((t: TeacherType) => ({
            label: `${t.name} ${t.surname}`,
            value: t.id,
          }))
        )
      })
  }, [])

  const handleUpdate = () => {
    if (!id) return
    const data = {
      name,
      room: { connect: { name: roomName } }, // agar roomId bo‘lsa id bilan jo‘natish kerak
      mainTeacher: mainTeacherId
        ? { connect: { id: mainTeacherId } }
        : undefined,
      supportTeacher: supportTeacherId
        ? { connect: { id: supportTeacherId } }
        : undefined,
    }

    instance()
      .patch(`/groups/${id}`, data)
      .then(() => {
        toast.success("Guruh yangilandi ✅")
        setEditMode(false)
      })
      .catch(() => toast.error("Xatolik!"))
  }

  if (loading) return <Spin size="large" className="flex justify-center mt-10" />
  if (!group) return <p className="p-5">Guruh topilmadi ❌</p>

  const studentColumns = [
    { title: "ID", dataIndex: "key" },
    { title: "Ism", dataIndex: "name" },
    { title: "Familiya", dataIndex: "surname" },
    { title: "Yosh", dataIndex: "age" },
    { title: "Hudud", dataIndex: "region" },
  ]

  return (
    <div className="p-5 flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
        >
          Orqaga
        </Button>
        {/* <PageCaption count={1} title={`Guruh: ${group.name}`} /> */}
        <Button type="primary" onClick={() => setEditMode(!editMode)}>
          {editMode ? "Bekor qilish" : "Tahrirlash"}
        </Button>
      </div>

      <Card title="Guruh haqida" bordered>
        {!editMode ? (
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <p><span className="font-semibold">Guruh nomi:</span> {group.name}</p>
              <p><span className="font-semibold">Xona:</span> {group.room?.name}</p>
              <p><span className="font-semibold">Yo‘nalish:</span> {group.stack?.name}</p>
            </div>
            <div className="flex flex-col gap-2">
              <p><span className="font-semibold">Asosiy ustoz:</span> {group.mainTeacher?.name} {group.mainTeacher?.surname}</p>
              <p><span className="font-semibold">Qo‘llab-quvvatlovchi ustoz:</span> {group.supportTeacher?.name} {group.supportTeacher?.surname}</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Guruh nomi" />
            <Input value={roomName} onChange={(e) => setRoomName(e.target.value)} placeholder="Xona" />
            <Select
              value={mainTeacherId || undefined}
              onChange={setMainTeacherId}
              options={teachers}
              placeholder="Asosiy ustoz"
            />
            <Select
              value={supportTeacherId || undefined}
              onChange={setSupportTeacherId}
              options={teachers}
              placeholder="Qo‘llab-quvvatlovchi ustoz"
            />
            <Button type="primary" onClick={handleUpdate}>Saqlash</Button>
          </div>
        )}
      </Card>

      <Card title="Talabalar ro‘yxati">
        <CustomTable columns={studentColumns} data={students} />
      </Card>
    </div>
  )
}

export default GroupMore
