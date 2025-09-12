import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { instance } from "../../../hooks"
import type { TeacherType } from "../../../@types/TeacherType"
import { Button, Card, Spin, Tag, Modal } from "antd"
import { toast } from "react-toastify"
import { DeleteFilled, EditFilled, ArrowLeftOutlined } from "@ant-design/icons"

const TeachersMore = () => {
  const { id } = useParams<{ id: string }>()
  const [teacher, setTeacher] = useState<TeacherType | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [studentsCount, setStudentsCount] = useState<number>(0)
  const [deleting, setDeleting] = useState<boolean>(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (id) {
      setLoading(true)

      Promise.all([
        instance().get(`/teachers/${id}`),
        instance().get(`/students?teacherId=${id}`), 
      ])
        .then(([teacherRes, studentsRes]) => {
          setTeacher(teacherRes.data.data || teacherRes.data)
          setStudentsCount(studentsRes.data?.data?.length || studentsRes.data?.length || 0)
        }).finally(() => setLoading(false))
    }
  }, [id])

  const handleDeleteTeacher = () => {
    if (!id) return
    
    Modal.confirm({
      title: 'Ustozni o‘chirish',
      content: `"${teacher?.name} ${teacher?.surname}" ustozini o‘chirishni istaysizmi? Bu amalni ortga qaytarib bo‘lmaydi.`,
      okText: 'Ha, o‘chirish',
      okType: 'danger',
      cancelText: 'Bekor qilish',
      onOk() {
        setDeleting(true)
        instance()
          .delete(`/teachers/${id}`)
          .then(() => {
            toast.success("Ustoz muvaffaqiyatli o'chirildi ✅")
            navigate('/teachers')
          })
          .catch((err) => {
            console.error("Ustoz o'chirishda xato:", err)
            if (
              err?.response?.data?.message?.includes("Foreign key constraint") ||
              err?.response?.data?.message?.includes("constraint")
            ) {
              toast.error(
                "Ushbu ustozni o'chirib bo'lmaydi ❌. Avval uning studentlari yoki guruhlarini boshqa ustozga o'tkazishingiz kerak."
              )
            } else {
              toast.error("Ustoz o'chirishda xatolik yuz berdi ❌")
            }
          })
          .finally(() => setDeleting(false))
      },
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <Spin size="large" />
      </div>
    )
  }

  if (!teacher) {
    return (
      <div className="p-5">
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate(-1)}
          className="mb-4"
        >
          Orqaga
        </Button>
        <div className="text-center text-red-500">O'qituvchi topilmadi</div>
      </div>
    )
  }

  return (
    <div className="p-5">
      <div className="flex items-center justify-between mb-4">
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate(-1)}
        >
          Orqaga
        </Button>
        <div className="flex gap-2">
          <Button
            danger
            loading={deleting}
            onClick={handleDeleteTeacher}
            icon={<DeleteFilled />}
          >
            O'chirish
          </Button>
          <Button
            type="primary"
            onClick={() => navigate(`/teachers/update/${id}`)}
            icon={<EditFilled />}
          >
            Tahrirlash
          </Button>
        </div>
      </div>

      <Card title={`${teacher.name} ${teacher.surname}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Chap tomon - Asosiy ma'lumotlar */}
          <div className="space-y-3">
            <div className="bg-gray-50 p-4 rounded-md">
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Ism:</span>
                <span className="ml-2">{teacher.name}</span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Familiya:</span>
                <span className="ml-2">{teacher.surname}</span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Yosh:</span>
                <span className="ml-2">{teacher.age}</span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Email:</span>
                <span className="ml-2">{teacher.email || 'Mavjud emas'}</span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Telefon:</span>
                <span className="ml-2">{teacher.phone || 'Mavjud emas'}</span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Jinsi:</span>
                <span className="ml-2">
                  <Tag color={teacher.gender === "Ayol" ? "pink" : "blue"}>
                    {teacher.gender || 'Noma\'lum'}
                  </Tag>
                </span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-gray-50 p-4 rounded-md">
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Oilaviy holati:</span>
                <span className="ml-2">
                  <Tag color={teacher.isMerried === "ha" ? "gold" : "blue"}>
                    {teacher.isMerried === "ha" ? "Turmush qurgan" : "Turmush qurmagan"}
                  </Tag>
                </span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">O'qigan joyi:</span>
                <span className="ml-2">{teacher.study || 'Mavjud emas'}</span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Tajriba:</span>
                <span className="ml-2">{teacher.experience ? `${teacher.experience} yil` : 'Mavjud emas'}</span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Status:</span>
                <span className="ml-2">
                  <Tag color="blue">{teacher.status?.name || "Noma'lum"}</Tag>
                </span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Yo'nalish:</span>
                <span className="ml-2">
                  <Tag color="green">{teacher.stack?.name || "Noma'lum"}</Tag>
                </span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Hudud:</span>
                <span className="ml-2">{teacher.region?.name || "Noma'lum"}</span>
              </div>
              <div className="mb-3 border-b pb-2">
                <span className="font-semibold">Studentlar soni:</span>
                <span className="ml-2">
                  <Tag color="purple">{studentsCount} ta</Tag>
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default TeachersMore