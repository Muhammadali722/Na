import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { instance } from "../../../hooks"
import { Card, Select, Input, Button, Spin, Modal } from "antd"
import { PageCaption, CustomTable } from "../../../components"
import type { GroupsType } from "../../../@types/GroupType"
import type { StudentType } from "../../../@types/StudentType"
import type { TeacherType } from "../../../@types/TeacherType"
import { ArrowLeftOutlined, DeleteOutlined, ExclamationCircleOutlined } from "@ant-design/icons"
import { toast } from "react-toastify"

const GroupMore = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [group, setGroup] = useState<GroupsType| null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [students, setStudents] = useState<StudentType[]>([])
  const [teachers, setTeachers] = useState<{ label: string; value: string }[]>([])
  const [editMode, setEditMode] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)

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
      room: { connect: { name: roomName } },
      mainTeacher: mainTeacherId
        ? { connect: { id: mainTeacherId } }
        : undefined,
      supportTeacher: supportTeacherId
        ? { connect: { id: supportTeacherId } }
        : undefined,
    }

    instance().patch(`/groups/${id}`, data).then(() => {
        toast.success("Guruh yangilandi ✅")
        setEditMode(false)
        instance().get(`/groups/${id}`).then((res) => {
            setGroup(res.data)
          })
      })
      // .catch(() => toast.error("Xatolik!"))
  }

  const handleDelete = () => {
    // if (!id) return
    
    Modal.confirm({
      title: 'Guruhni o‘chirish',
      // icon: <ExclamationCircleOutlined />,
      content: `"${group?.name}" guruhini o‘chirishni istaysizmi? Bu amalni ortga qaytarib bo‘lmaydi.`,
      okText: 'Ha, o‘chirish',
      okType: 'danger',
      cancelText: 'Bekor qilish',
      onOk(){
        setDeleteLoading(true)
        instance().delete(`/groups/${id}`).then(() => {
            toast.success("Guruh muvaffaqiyatli o‘chirildi ✅")
            navigate('/groups')
          }).finally(() => {setDeleteLoading(false)})
      },
    })
  }
  if (loading) return <Spin size="large" className="flex justify-center mt-10" />
  if (!group) return <p className="p-5">Guruh topilmadi ❌</p>

  // const studentColumns = [
  //   { title: "ID", dataIndex: "id" },
  //   { title: "Ism", dataIndex: "name" },
  //   { title: "Familiya", dataIndex: "surname" },
  //   { title: "Yosh", dataIndex: "age" },
  //   { title: "Hudud", dataIndex: "region" },
  // ]
  return (
    <div className="p-5 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
          >
            Orqaga
          </Button>
          <h1 className="text-xl font-semibold">{group.name} guruhi</h1>
        </div> 
        <div className="flex items-center gap-2">
          <Button 
            type="primary" 
            onClick={() => setEditMode(!editMode)}
            className="flex items-center"
          >
            {editMode ? "Bekor qilish" : "Tahrirlash"}
          </Button> 
          <Button 
            danger 
            icon={<DeleteOutlined />}
            loading={deleteLoading}
            onClick={handleDelete}
            className="flex items-center"
          >
            O'chirish
          </Button>
        </div>
      </div>
      <Card title="Guruh haqida">
        {!editMode ? (
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <p><span className="font-semibold">Guruh nomi:</span> {group.name}</p>
              <p><span className="font-semibold">Xona:</span> {group.room?.name}</p>
              <p><span className="font-semibold">Yo'nalish:</span> {group.stack?.name}</p>
              <p><span className="font-semibold">Status:</span> 
                <span className={`ml-2 px-2 py-1 rounded text-xs ${group.status ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}> {/* Grupada Status bolsa GREEN boladi bolmasa RED */}
                  {group.status ? 'Grupa Yahshi' : 'Grupa juda Lazy'}  {/* Group Status bor bolsa Aktive : bolmasa aktiv emas */}
                 
                </span>
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p><span className="font-semibold">Grupa Ochilgan vaqt</span> {new Date(group.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Guruh nomi</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Guruh nomi" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Xona</label>
              <Input value={roomName} onChange={(e) => setRoomName(e.target.value)} placeholder="Xona" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Asosiy ustoz</label>
              <Select
                value={mainTeacherId || undefined}
                onChange={setMainTeacherId}
                options={teachers}
                placeholder="Asosiy ustoz"
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Qo'llab-quvvatlovchi ustoz</label>
              <Select
                value={supportTeacherId || undefined}
                onChange={setSupportTeacherId}
                options={teachers}
                placeholder="Qo'llab-quvvatlovchi ustoz"
                className="w-full"
              />
            </div>
            <div className="md:col-span-2">
              <Button type="primary" onClick={handleUpdate}>Saqlash</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default GroupMore