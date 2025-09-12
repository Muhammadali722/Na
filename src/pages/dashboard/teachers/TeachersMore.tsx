import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { instance } from "../../../hooks"
import type {  TeacherType } from "../../../@types/TeacherType"
import { Button, Card, Spin, Tag } from "antd"
import { toast } from "react-toastify"
import { DeleteFilled, EditFilled } from "@ant-design/icons"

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
          setTeacher(teacherRes.data)
          setStudentsCount(studentsRes.data?.length || 0)
        })
        .catch(() => toast.error("Ma’lumotlarni yuklashda xato"))
        .finally(() => setLoading(false))
    }
  }, [id])

  const handleDeleteTeacher = () => {
    if (!id) return
    setDeleting(true)

    instance()
      .delete(`/teachers/${id}`)
      .then(() => {
        toast.success("Ustoz muvaffaqiyatli o‘chirildi ✅")
        navigate(-1)
      })
      .catch((err) => {
        console.error("Ustoz o‘chirishda xato:", err)
        if (
          err?.response?.data?.message?.includes(
            "Foreign key constraint violated"
          )
        ) {
          toast.error(
            "Ushbu ustozni o‘chirib bo‘lmaydi ❌. Avval uning studentlari yoki ish joylarini olib tashlashingiz kerak."
          )
        } else {
          toast.error("Ustoz o‘chirishda xatolik yuz berdi ❌")
        }
      })
      .finally(() => setDeleting(false))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <Spin size="large" />
      </div>
    )
  }

  if (!teacher) {
    return <div className="p-5">O‘qituvchi topilmadi</div>
  }

  return (
    <div className="p-5">
      <Card
        title={`${teacher.name} ${teacher.surname}`}
        extra={
          <button
            onClick={() => navigate(-1)}
            className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
          >
            Orqaga
          </button>
        }
      >
        <div className="grid grid-cols-2 gap-5">
          {/* 🔹 Chap tomon */}
          <div>
            <p><b>Ism:</b> {teacher.name}</p>
            <p><b>Familiya:</b> {teacher.surname}</p>
            <p><b>Yosh:</b> {teacher.age}</p>
            <p><b>Email:</b> {teacher.email}</p>
            <p><b>Telefon:</b> {teacher.phone}</p>
            <p><b>Jinsi:</b> {teacher.gender}</p>
            <p><b>Oilaviy holati:</b> {teacher.isMerried}</p>
            <p><b>O‘qigan joyi:</b> {teacher.study}</p>
            <p><b>Tajriba:</b> {teacher.experience} yil 🔥</p>
          </div>

          {/* 🔹 O‘ng tomon */}
          <div>
            <p>
              <b>Status:</b>{" "}
              <Tag color="blue">{teacher.status?.name || "Noma’lum"}</Tag>
            </p>
            <p>
              <b>Mutaxassislik (Stack):</b>{" "}
              {/* <Tag color="green">{teacher.stack}</Tag> */}
            </p>
            {/* <p><b>Hudud:</b> {teacher.regionId}</p>
            <p><b>Studentlar soni:</b> {studentsCount}</p> */}

            <div className="mt-3 flex flex-col gap-2 w-[60%]">
              <Button
                danger
                loading={loading}
                onClick={handleDeleteTeacher}
                className="!w-full !h-[40px]"
                type="primary"
                icon={<DeleteFilled />}
              >
                O‘chirish
              </Button>

              <Button
                onClick={() => navigate(`/teachers/update/${id}`)}
                className="!bg-green-500 !w-full !h-[40px]"
                type="primary"
                icon={<EditFilled />}
              >
                Tahrirlash
              </Button>
            </div>

            <b className="block mt-4">Ish joylari:</b>
            
          </div>
        </div>
      </Card>
    </div>
  )
}

export default TeachersMore
