// import { Input, Select } from "antd"
// import { CreateCaption } from "../../../components"
// import { useEffect, useState } from "react"
// import { instance } from "../../../hooks"
// import type { RegionType } from "../../../@types/RegionType"
// import type { GroupsType } from "../../../@types/GroupType"
// import { toast } from "react-toastify"
// import { useNavigate } from "react-router-dom"

// const StudentsCreate = () => {
//   const [loading, setLoading] = useState<boolean>(false)
//   const navigate = useNavigate()

//   // form states
//   const [name, setName] = useState<string>("")
//   const [surname, setSurname] = useState<string>("")
//   const [age, setAge] = useState<string>("")
//   const [district, setDistrict] = useState<string>("")
//   const [email, setEmail] = useState<string>("")
//   const [phone, setPhone] = useState<string>("")
//   const [study, setStudy] = useState<string>("")
//   const [status, setStatus] = useState<boolean | null>(null)
//   const [studentId, setStudentId] = useState<number | null>(null)

//   // API states
//   const [regionId, setRegionId] = useState<string>("")
//   const [regions, setRegions] = useState<{ label: string; value: number }[]>([])
//   const [groupId, setGroupId] = useState<string>("")
//   const [groups, setGroups] = useState<{ label: string; value: number }[]>([])

//   // Get all regions
//   useEffect(() => {
//     instance()
//       .get("/regions")
//       .then((res) => {
//         setRegions(
//           res.data.data.map((item: RegionType) => ({
//             label: item.name,
//             value: item.id,
//           }))
//         )
//       })
//       .catch((error) => {
//         console.error("Error fetching regions:", error)
//         toast.error("Viloyatlarni yuklashda xatolik")
//       })
//   }, [])

//   // Get all groups
//   useEffect(() => {
//     instance()
//       .get("/groups")
//       .then((res) => {
//         setGroups(
//           res.data.data.map((item: GroupsType) => ({
//             label: item.name,
//             value: item.id,
//           }))
//         )
//       })
//       .catch((error) => {
//         console.error("Guruhlarni yuklashda xato:", error)
//         toast.error("Guruhlarni yuklashda xatolik")
//       })
//   }, [])

//   // Submit
//   function handleCreateStudent(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     setLoading(true)

//     if (!name || !surname || !regionId || !groupId) {
//       toast.error("Iltimos, barcha majburiy maydonlarni to'ldiring")
//       setLoading(false)
//       return
//     }
//     const data = {
//       studentId: Number(studentId),
//       name,
//       surname,
//       age: age ? Number(age) : 0,
//       groupId: groupId ? Number(groupId) : 0,
//       regionId: regionId ? Number(regionId) : 0,
//       district: district || undefined,
//       study: study || undefined,
//       phone: phone || undefined,
//       email: email || undefined,
//       status, // ✅ boolean qiymat
//     }

//     console.log("Sending data:", data)

//     instance()
//       .post("/students", data)
//       .then(() => {
//         toast.success("O'quvchi muvaffaqiyatli qo'shildi ✅", {
//           onClose: () => navigate(-1),
//           autoClose: 1499,
//         })
//       })
//       .catch((error) => {
//         console.error("Xato bor", error)
//         if (error.response?.data?.message) {
//           if (Array.isArray(error.response.data.message)) {
//             error.response.data.message.forEach((msg: string) => toast.error(msg))
//           } else {
//             toast.error(error.response.data.message)
//           }
//         } else {
//           toast.error("Xatolik yuz berdi")
//         }
//       })
//       .finally(() => {
//         setLoading(false)
//       })
//   }

//   return (
//     <form autoCapitalize="off" onSubmit={handleCreateStudent} className="p-5">
//       <CreateCaption isLoading={loading} title="Yangi o'quvchi qo'shish" />
//       <div className="flex mt-5 justify-between">
//         <div className="w-[45%] flex flex-col gap-5">
//           <Input 
//             value={name} 
//             onChange={(e) => setName(e.target.value)} 
//             allowClear 
//             placeholder="Ism" 
//             size="large" 
//             required 
//           />
//           <Input 
//             value={surname} 
//             onChange={(e) => setSurname(e.target.value)} 
//             allowClear 
//             placeholder="Familiya" 
//             size="large" 
//             required 
//           />
//           <Input 
//             value={age} 
//             type="number" 
//             onChange={(e) => setAge(e.target.value)} 
//             allowClear 
//             placeholder="Yosh" 
//             size="large" 
//           />
//           <Input 
//             value={email} 
//             onChange={(e) => setEmail(e.target.value)} 
//             allowClear 
//             placeholder="Email" 
//             size="large" 
//             type="email" 
//           />
//           <Input 
//             value={phone} 
//             onChange={(e) => setPhone(e.target.value)} 
//             allowClear 
//             placeholder="Telefon" 
//             size="large" 
//           />
//         </div>

//         <div className="w-[45%] flex flex-col gap-5">
//           <Select 
//             onChange={setRegionId} 
//             value={regionId} 
//             showSearch 
//             allowClear 
//             className="!w-full" 
//             size="large" 
//             placeholder="Viloyat tanlang" 
//             options={regions} 
//           />
//           <Input 
//             value={district} 
//             onChange={(e) => setDistrict(e.target.value)} 
//             allowClear 
//             placeholder="Tuman" 
//             size="large" 
//           />
//           <Select 
//             onChange={setGroupId} 
//             value={groupId} 
//             showSearch 
//             allowClear 
//             className="!w-full" 
//             size="large" 
//             placeholder="Guruh tanlang" 
//             options={groups} 
//           />
//           <Select 
//             onChange={setStatus} 
//             value={status} 
//             allowClear 
//             className="!w-full" 
//             size="large" 
//             placeholder="Status tanlang" 
//             options={[
//               { label: "O‘qiyapti", value: true }, 
//               { label: "O‘qimayapti", value: false }
//             ]}
//           />
//           <Input 
//             value={study} 
//             onChange={(e) => setStudy(e.target.value)} 
//             allowClear 
//             placeholder="O‘qish joyi" 
//             size="large" 
//           />
//         </div>
//       </div>
//       <button 
//         type="submit" 
//         className="mt-5 bg-blue-500 text-white px-5 py-2 rounded"
//         disabled={loading}
//       >
//         Saqlash
//       </button>
//     </form>
//   )
// }

// export default StudentsCreate


import { Input, Select } from "antd"
import { CreateCaption } from "../../../components"
import { useEffect, useState } from "react"
import { instance } from "../../../hooks"
import type { RegionType } from "../../../@types/RegionType"
import type { GroupsType } from "../../../@types/GroupType"
import { toast } from "react-toastify"
import { useNavigate, useParams } from "react-router-dom"

const StudentsCreate = () => {
  const { id } = useParams<{ id: string }>()
  const [loading, setLoading] = useState<boolean>(false)
  const navigate = useNavigate()

  // Kod objects
  const [studentId, setStudentId] = useState<number | null>(null)
  const [name, setName] = useState<string>("")
  const [surname, setSurname] = useState<string>("")
  const [age, setAge] = useState<string>("")
  const [district, setDistrict] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  const [phone, setPhone] = useState<string>("")
  const [study, setStudy] = useState<string>("")
  const [status, setStatus] = useState<boolean | null>(null)

  // API objects
  const [regionId, setRegionId] = useState<string>("")
  const [regions, setRegions] = useState<{ label: string; value: number }[]>([])
  const [groupId, setGroupId] = useState<string>("")
  const [groups, setGroups] = useState<{ label: string; value: number }[]>([])

  // 🔹 Get all regions
  useEffect(() => {
    instance()
      .get("/regions")
      .then((res) => {
        setRegions(
          res.data.data.map((item: RegionType) => ({
            label: item.name,
            value: item.id,
          }))
        )
      })
      .catch(() => toast.error("Viloyatlarni yuklashda xatolik"))
  }, [])

  // 🔹 Get all groups
  useEffect(() => {
    instance()
      .get("/groups")
      .then((res) => {
        setGroups(
          res.data.data.map((item: GroupsType) => ({
            label: item.name,
            value: item.id,
          }))
        )
      })
      .catch(() => toast.error("Guruhlarni yuklashda xatolik"))
  }, [])
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    // 100% shularni berish kerak bolmasa ishlamaydi
    if (!name || !surname || !regionId || !groupId) {
      toast.error("Iltimos, barcha majburiy maydonlarni to'ldiring")
      setLoading(false)
      return
    }

    const data = {
      studentId: Number(studentId),
      name,
      surname,
      age: age ? Number(age) : 0, // Agar age bolsa NumberType boladi ? bolmasa 0 boladi
      groupId: groupId ? Number(groupId) : 0, // Agar group bolsa groupType boladi ? bolmasa 0 boladi
      regionId: regionId ? Number(regionId) : 0,// Agar Region bolsa RegionType boladi ? bolmasa 0 boladi
      district: district || undefined,
      study: study || undefined,
      phone: phone || undefined,
      email: email || undefined,// Juda kerakli joy
      status,}
    const res = id ? instance().patch(`/students/${id}`, data) : instance().post("/students", data)
      res.then(() => {toast.success(id ? "O‘quvchi muvaffaqiyatli yangilandi ✅" : "O‘quvchi muvaffaqiyatli qo‘shildi ✅",
          { onClose: () => navigate(-1), autoClose: 1500,})
      })
      .finally(() => setLoading(false))
  }

  return (
    <form autoCapitalize="off" onSubmit={handleSubmit} className="p-5">
      <CreateCaption
        isLoading={loading}
        title={id ? "O‘quvchini yangilash" : "Yangi o‘quvchi qo‘shish"}
      />
      <div className="flex mt-5 justify-between">
        <div className="w-[45%] flex flex-col gap-5">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            allowClear
            placeholder="Ism"
            size="large"
            required
          />
          <Input
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            allowClear
            placeholder="Familiya"
            size="large"
            required
          />
          <Input
            value={age}
            type="number"
            onChange={(e) => setAge(e.target.value)}
            allowClear
            placeholder="Yosh"
            size="large"
          />
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            allowClear
            placeholder="Email"
            size="large"
            type="email"
          />
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            allowClear
            placeholder="Telefon"
            size="large"
          />
        </div>

        <div className="w-[45%] flex flex-col gap-5">
          <Select
            onChange={setRegionId}
            value={regionId || undefined}
            showSearch
            allowClear
            className="!w-full"
            size="large"
            placeholder="Viloyat tanlang"
            options={regions}
          />
          <Input
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            allowClear
            placeholder="Tuman"
            size="large"
          />
          <Select
            onChange={setGroupId}
            value={groupId || undefined}
            showSearch
            allowClear
            className="!w-full"
            size="large"
            placeholder="Guruh tanlang"
            options={groups}
          />
          <Select
            onChange={setStatus}
            value={status ?? undefined}
            allowClear
            className="!w-full"
            size="large"
            placeholder="Status tanlang"
            options={[
              { label: "O‘qiyapti", value: true },
              { label: "O‘qimayapti", value: false },
            ]}
          />
          <Input
            value={study}
            onChange={(e) => setStudy(e.target.value)}
            allowClear
            placeholder="O‘qish joyi"
            size="large"
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-5 bg-blue-500 text-white px-5 py-2 rounded"
        disabled={loading}
      >
        {loading ? "Saqlanmoqda..." : id ? "Yangilash" : "Saqlash"}
      </button>
    </form>
  )
}
export default StudentsCreate

