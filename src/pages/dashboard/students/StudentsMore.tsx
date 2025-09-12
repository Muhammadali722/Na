
// import { useEffect, useState } from "react"
// import { useNavigate, useParams } from "react-router-dom"
// import { instance } from "../../../hooks"
// import { toast } from "react-toastify"
// import { Card, Spin, Button, Popconfirm } from "antd"
// import type { StudentType } from "../../../@types/StudentType"
// import { DeleteFilled, EditFilled } from "@ant-design/icons"

// const StudentsMore = () => {
//   const { id } = useParams<{ id: string }>()
//   const navigate = useNavigate()

//   const [student, setStudent] = useState<StudentType | null>(null)
//   const [loading, setLoading] = useState<boolean>(true)
//   const [_deleting, setDeleting] = useState<boolean>(false)

//   // Studentni olish
//   useEffect(() => {
// 		instance()
// 			.get(`/students/${id}`)
// 			.then(res => {
// 				setStudent(res.data)
// 			})
//       .catch((err) => {
//         console.error("Studentni olishda xato:", err)
//         toast.error("Studentni olishda xatolik yuz berdi ❌")
//       })
//       .finally(() => setLoading(false))
//   }, [id])

//   // Studentni o‘chirish
//   const handleDelete = () => {
//     if (!id) return
//     setDeleting(true)
//     instance()
//       .delete(`/students/${id}`)
//       .then(() => {
//         toast.success("Student muvaffaqiyatli o‘chirildi ✅", {
//           onClose: () => navigate(-1),
//         })
//       })
//       .catch((err) => {
//         console.error("Studentni o‘chirishda xato:", err)
//         toast.error("Studentni o‘chirishda xatolik yuz berdi ❌")
//       })
//       .finally(() => setDeleting(false))
//   }

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-[80vh]">
//         <Spin size="large" />
//       </div>
//     )
//   }

//   if (!student) {
//     return <p className="text-center mt-10 text-red-500">Student topilmadi ❌</p>
//   }

//   return (
//     <div className="p-5">
//       <Card title={`${student.name} ${student.surname}`} className="shadow-lg">
//         <div className="flex">
//           <div className="w-[45%]">
//           <p><b>Student ID:</b> {student.studentId}</p>
//         <p><b>Ism:</b> {student.name}</p>
//         <p><b>Familiya:</b> {student.surname}</p>
//         <p><b>Yosh:</b> {student.age}</p>
//         <p><b>Viloyat:</b> {student.regionId}</p>
//         <p><b>Tuman:</b> {student.district}</p>
//         <p><b>Guruh:</b> {student.groupName || student.groupId}</p>
//         <p><b>Telefon:</b> {student.phone}</p>
//         <p><b>Email:</b> {student.email}</p>
//         <p>
//           <b>Status:</b>{" "}
//           {student.status ? (
//             <span className="text-green-600 font-semibold">O‘qiyapti</span>
//           ) : (
//             <span className="text-red-600 font-semibold">O‘qimayapti</span>
//           )}
//         </p>
//         <p><b>O‘qish joyi:</b> {student.study}</p>
//           </div>
//           <div className="w-[45%] flex flex-col gap-2">
//           <Button onClick={() => handleDelete()} className='!bg-red-500 !w-full !h-[40px]' type='primary' icon={<DeleteFilled />}
// 					></Button>
// 					<Button onClick={() => navigate('/students/create')} className='!bg-green-500 !w-full !h-[40px]'  type='primary' icon={<EditFilled />}
// 					></Button>
// 				</div>
//         <div className='flex items-center gap-[15px]'>
// 					</div>
//         </div>       
//       </Card>
//     </div>
//   )
// }

// export default StudentsMore




// Second version


// bc8e5b 



// import { Input, Select } from "antd"
// import { CreateCaption } from "../../../components"
// import { useEffect, useState } from "react"
// import { instance } from "../../../hooks"
// import type { RegionType } from "../../../@types/RegionType"
// import type { GroupsType } from "../../../@types/GroupType"
// import { toast } from "react-toastify"
// import { useNavigate, useParams } from "react-router-dom"

// const StudentsMore = () => {
//   const { id } = useParams()
//   const navigate = useNavigate()
//   const [loading, setLoading] = useState<boolean>(false)
//   const [editMode, setEditMode] = useState<boolean>(false)

//   // Student fields
//   const [name, setName] = useState<string>("")
//   const [surname, setSurname] = useState<string>("")
//   const [age, setAge] = useState<string>("")
//   const [district, setDistrict] = useState<string>("")
//   const [phone, setPhone] = useState<string>("")
//   const [email, setEmail] = useState<string>("")
//   const [study, setStudy] = useState<string>("")
//   const [status, setStatus] = useState<string>("") // O‘qiyapti/O‘qimayapti

//   // API data
//   const [regions, setRegions] = useState<{ label: string; value: number }[]>([])
//   const [regionId, setRegionId] = useState<string>("")
//   const [groups, setGroups] = useState<{ label: string; value: number }[]>([])
//   const [groupId, setGroupId] = useState<string>("")

//   // Get regions
//   useEffect(() => {
//     instance()
//       .get("/regions")
//       .then(res => {
//         setRegions(res.data.data.map((r: RegionType) => ({ label: r.name, value: r.id })))
//       })
//       .catch(() => toast.error("Viloyatlarni yuklashda xatolik"))
//   }, [])

//   // Get groups
//   useEffect(() => {
//     instance()
//       .get("/groups")
//       .then(res => {
//         setGroups(res.data.data.map((g: GroupsType) => ({ label: g.name, value: g.id })))
//       })
//       .catch(() => toast.error("Guruhlarni yuklashda xatolik"))
//   }, [])

//   // Edit mode
//   useEffect(() => {
//     if (id) {
//       setEditMode(true)
//       setLoading(true)
//       instance()
//         .get(`/students/${id}`)
//         .then(res => {
//           const s = res.data
//           setName(s.name || "")
//           setSurname(s.surname || "")
//           setAge(s.age ? String(s.age) : "")
//           setDistrict(s.district || "")
//           setPhone(s.phone || "")
//           setEmail(s.email || "")
//           setStudy(s.study || "")
//           setStatus(s.status ? "O‘qiyapti" : "O‘qimayapti")
//           setRegionId(s.region?.id ? String(s.region.id) : "")
//           setGroupId(s.group?.id ? String(s.group.id) : "")
//         })
//         .finally(() => setLoading(false))
//     }
//   }, [id])

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault()
//     setLoading(true)

//     if (!name || !surname || !regionId || !groupId) {
//       toast.error("Iltimos, barcha majburiy maydonlarni to'ldiring")
//       setLoading(false)
//       return
//     }

//     const data = {
//       name,
//       surname,
//       age: age ? Number(age) : undefined,
//       district: district || undefined,
//       phone,
//       email: email || undefined,
//       study: study || undefined,
//       status: status === "O‘qiyapti",
//       region: { connect: { id: Number(regionId) } },
//       group: { connect: { id: Number(groupId) } },
//     }

//     const request = editMode
//       ? instance().patch(`/students/${id}`, data)
//       : instance().post("/students", data)

//     request
//       .then(() => {
//         toast.success(editMode ? "Muvaffaqiyatli yangilandi" : "Muvaffaqiyatli qo'shildi", {
//           onClose: () => navigate(-1),
//           autoClose: 1000,
//         })
//       })
//       .catch(err => {
//         console.error("Studentni saqlashda xato:", err)
//         toast.error("Xatolik yuz berdi")
//       })
//       .finally(() => setLoading(false))
//   }

//   return (
//     <form onSubmit={handleSubmit} className="p-5">
//       <CreateCaption
//         isLoading={loading}
//         title={editMode ? "Studentni" : "Yangi student"}
//       />
//       <div className="flex mt-5 justify-between">
//         <div className="w-[45%] flex flex-col gap-5">
//           <Input
//             value={name}
//             onChange={e => setName(e.target.value)}
//             placeholder="Student ismi"
//             size="large"
//             required
//           />
//           <Input
//             value={surname}
//             onChange={e => setSurname(e.target.value)}
//             placeholder="Student familiyasi"
//             size="large"
//             required
//           />
//           <Input
//             value={age}
//             onChange={e => setAge(e.target.value)}
//             type="number"
//             placeholder="Yoshi"
//             size="large"
//           />
//           <Input
//             value={district}
//             onChange={e => setDistrict(e.target.value)}
//             placeholder="Tuman"
//             size="large"
//           />
//           <Input
//             value={phone}
//             onChange={e => setPhone(e.target.value)}
//             placeholder="Telefon raqami"
//             size="large"
//           />
//           <Input
//             value={email}
//             onChange={e => setEmail(e.target.value)}
//             placeholder="Email"
//             size="large"
//             type="email"
//           />
//         </div>
//         <div className="w-[45%] flex flex-col gap-5">
//           <Select
//             value={regionId}
//             onChange={setRegionId}
//             placeholder="Viloyat"
//             options={regions}
//             size="large"
//             className="!w-full"
//           />
//           <Select
//             value={groupId}
//             onChange={setGroupId}
//             placeholder="Guruh"
//             options={groups}
//             size="large"
//             className="!w-full"
//           />
//           <Select
//             value={status}
//             onChange={setStatus}
//             placeholder="Status"
//             options={[
//               { label: "O‘qiyapti", value: "O‘qiyapti" },
//               { label: "O‘qimayapti", value: "O‘qimayapti" },
//             ]}
//             size="large"
//             className="!w-full"
//           />
//           <Input
//             value={study}
//             onChange={e => setStudy(e.target.value)}
//             placeholder="O‘qish joyi"
//             size="large"
//           />
//         </div>
//       </div>
//       <div className="mt-5">
//         <button
//           type="submit"
//           className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md"
//           disabled={loading}
//         >
//           {editMode ? "Yangilash" : "Qo'shish"}
//         </button>
//       </div>
//     </form>
//   )
// }

// export default StudentsMore



// // Third version

// import { useEffect, useState } from "react"
// import { useNavigate, useParams } from "react-router-dom"
// import { instance } from "../../../hooks"
// import { toast } from "react-toastify"
// import { Card, Spin, Button, Popconfirm, Input, Select, Modal } from "antd"
// import type { RegionType } from "../../../@types/RegionType"
// import type { GroupsType } from "../../../@types/GroupType"
// import type { StudentType } from "../../../@types/StudentType"
// import { ArrowLeftOutlined, DeleteFilled, EditFilled, SaveFilled } from "@ant-design/icons"

// const StudentsMore = () => {
//   const { id } = useParams<{ id: string }>()
//   const navigate = useNavigate()

//   const [student, setStudent] = useState<StudentType | null>(null)
//   const [loading, setLoading] = useState<boolean>(true)
//   const [editMode, setEditMode] = useState<boolean>(false)
//   const [saving, setSaving] = useState<boolean>(false)

//   // Form states
//   const [name, setName] = useState("")
//   const [surname, setSurname] = useState("")
//   const [age, setAge] = useState<string>("")
//   const [district, setDistrict] = useState("")
//   const [phone, setPhone] = useState("")
//   const [email, setEmail] = useState("")
//   const [study, setStudy] = useState("")
//   const [status, setStatus] = useState("O‘qiyapti")
//   const [regionId, setRegionId] = useState<string>("")
//   const [groupId, setGroupId] = useState<string>("")


//   // Select data
//   const [regions, setRegions] = useState<{ label: string; value: number }[]>([])
//   const [groups, setGroups] = useState<{ label: string; value: number }[]>([])

//   // Regions
//   useEffect(() => {
//     instance()
//       .get("/regions")
//       .then(res => {
//         setRegions(res.data.data.map((r: RegionType) => ({ label: r.name, value: r.id })))
//       })
//   }, [])

//   // Groups
//   useEffect(() => {
//     instance()
//       .get("/groups")
//       .then(res => {
//         setGroups(res.data.data.map((g: GroupsType) => ({ label: g.name, value: g.id })))
//       })
//   }, [])

//   // Student details
//   useEffect(() => {
//     if (id) {
//       setLoading(true)
//       instance()
//         .get(`/students/${id}`)
//         .then(res => {
//           const s = res.data
//           setStudent(s)
//           // Formga qiymatlarni yuklash
//           setName(s.name || "")
//           setSurname(s.surname || "")
//           setAge(s.age ? String(s.age) : "")
//           setDistrict(s.district || "")
//           setPhone(s.phone || "")
//           setEmail(s.email || "")
//           setStudy(s.study || "")
//           setStatus(s.status ? "O‘qiyapti" : "O‘qimayapti")
//           setRegionId(s.region?.id ? String(s.region.id) : "")
//           setGroupId(s.group?.id ? String(s.group.id) : "")
//         })
//         .catch(() => toast.error("Studentni olishda xato"))
//         .finally(() => setLoading(false))
//     }
//   }, [id])

//   // Delete
//   const handleDelete = () => {
//     if (!id) return
//     instance()
//       .delete(`/students/${id}`)
//       .then(() => {
//         toast.success("Student muvaffaqiyatli o‘chirildi ✅", {
//           onClose: () => navigate(-1),
//         })
//       })
//       .catch(() => toast.error("Studentni o‘chirishda xato ❌"))
//   }

//   // Update
//   const handleUpdate = () => {
//     if (!id) return
//     setSaving(true)

//     const data = {
//       name,
//       surname,
//       age: age ? Number(age) : undefined,
//       district,
//       phone,
//       email,
//       study,
//       status: status === "O‘qiyapti",
//       region: { connect: { id: Number(regionId) } },
//       group: { connect: { id: Number(groupId) } },
//     }

//     instance()
//       .patch(`/students/${id}`, data)
//       .then(() => {
//         toast.success("Student muvaffaqiyatli yangilandi ✅")
//         setEditMode(false)
//       })
//       .catch(() => toast.error("Studentni yangilashda xato ❌"))
//       .finally(() => setSaving(false))
//   }

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-[80vh]">
//         <Spin size="large" />
//       </div>
//     )
//   }

//   if (!student) {
//     return <p className="text-center mt-10 text-red-500">Student topilmadi ❌</p>
//   }

//   // Asosiy Deleate start
//   const [deleteId, setDeleteId] = useState<string | null | undefined>(null)
// 	const [deleteLoading, setDeleteLoading] = useState<boolean>(false)
// 	const [showModal, setShowModal] = useState(false)
// 	function handleDelete() {
// 		setShowModal(true)
// 		setDeleteId(id)
// 	}
// 	// Delete part
// 	function handleDeleteStack() {
// 		setDeleteLoading(true)
// 		instance()
// 			.delete(`/stacks/${deleteId}`)
// 			.then(() => {
// 				toast.success("O'chirildi!", {
// 					onClose: () => {
// 						setDeleteLoading(false)
// 						setShowModal(false)
// 						navigate(-1)
// 					},
// 					autoClose: 1000,
// 				})
// 			})
// 			.catch(() => {
// 				toast.error('Bu stackda guruh mavjud!', {
// 					onClose: () => {
// 						setDeleteLoading(false)
// 						setShowModal(false)
// 					},
// 					autoClose: 1000,
// 				})
// 			})
// 	}

//   return (
//     <div className="p-5 flex justify-between gap-5">
//       {/* Chap tomonda info */}
//       <Card title="Student haqida to‘liq ma’lumot" className="w-[50%] shadow-md">
//         {!editMode ? (
//           <div className="space-y-2">
//             <p><b>ID:</b> {student.studentId}</p>
//             <p><b>Ism:</b> {student.name}</p>
//             <p><b>Familiya:</b> {student.surname}</p>
//             <p><b>Yosh:</b> {student.age}</p>
//             <p><b>Viloyat:</b> {student.region?.name}</p>
//             <p><b>Tuman:</b> {student.district}</p>
//             <p><b>Guruh:</b> {student.group?.name || student.groupId}</p>
//             <p><b>Telefon:</b> {student.phone}</p>
//             <p><b>Email:</b> {student.email}</p>
//             <p>
//               <b>Status:</b>{" "}
//               {student.status ? (
//                 <span className="text-green-600 font-semibold">O‘qiyapti</span>
//               ) : (
//                 <span className="text-red-600 font-semibold">O‘qimayapti</span>
//               )}
//             </p>
//             <p><b>O‘qish joyi:</b> {student.study}</p>
//           </div>
//         ) : (
//           // Update form
//           <div className="flex flex-col gap-3">
//             {/* <Button icon /> */}
//             <button onClick={() => navigate(-1)}>
// 						<ArrowLeftOutlined className='!text-[20px] cursor-pointer hover:scale-[1.1] duration-300' />
// 					</button>
//             <div>
//             <Input value={name} onChange={e => setName(e.target.value)} placeholder="Ism" />
//             <Input value={surname} onChange={e => setSurname(e.target.value)} placeholder="Familiya" />
//             <Input value={age} onChange={e => setAge(e.target.value)} type="number" placeholder="Yosh" />
//             <Input value={district} onChange={e => setDistrict(e.target.value)} placeholder="Tuman" />
//             <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Telefon" />
//             <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
//             <Input value={study} onChange={e => setStudy(e.target.value)} placeholder="O‘qish joyi" />
//             <Select
//               value={status}
//               onChange={setStatus}
//               options={[
//                 { label: "O‘qiyapti", value: "O‘qiyapti" },
//                 { label: "O‘qimayapti", value: "O‘qimayapti" },
//               ]}
//             />
//             <Select className="w-full" value={regionId} onChange={setRegionId} options={regions} placeholder="Viloyat" />
//             <Select className="w-full" value={groupId} onChange={setGroupId} options={groups} placeholder="Guruh" />
//             </div>
//           </div>
//         )}
//       </Card>

//       {/* O‘ng tomonda actions */}
//       <Card title="Amallar" className="w-[40%] shadow-md flex flex-col gap-3">
//         {!editMode ? (
//           <>
//             {/* <Popconfirm
//               title="Studentni o‘chirishni tasdiqlaysizmi?"
//               onConfirm={handleDelete}
//               okText="Ha"
//               cancelText="Yo‘q"
//             >
              
//             </Popconfirm> */}
//             <Button  type="primary" onClick={() => handleDelete()} icon={<DeleteFilled />}>
//                 O‘chirish
//               </Button>
//             <Button type="primary" icon={<EditFilled />} onClick={() => setEditMode(true)}>
//               Yangilash
//             </Button>
//           </>
//         ) : (
//           <Button
//             type="primary"
//             icon={<SaveFilled />}
//             loading={saving}
//             onClick={handleUpdate}
//           >
//             Saqlash
//           </Button>
//         )}
//       </Card>
//       <Modal cancelText='Qoldirish' okText='Allbatta ochirish' okButtonProps={{ type: 'primary', className: '!bg-[#bc8e5b]' }} confirmLoading={deleteLoading} open={showModal} onCancel={() => setShowModal(false)} onOk={handleDeleteStack} title={'O‘chirish tasdiqlansin!'}>
// 				<p>Haqiqatan ham ushbu stackni o‘chirib tashlamoqchimisiz? </p>
// 			</Modal>
//     </div>
//   )
// }

// export default StudentsMore




// Tushinish kerak 



import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { instance } from "../../../hooks"
import { toast } from "react-toastify"
import { Card, Spin, Button, Input, Select, Modal } from "antd"
import type { RegionType } from "../../../@types/RegionType"
import type { GroupsType } from "../../../@types/GroupType"
import type { StudentType } from "../../../@types/StudentType"
import { ArrowLeftOutlined, DeleteFilled, EditFilled, SaveFilled } from "@ant-design/icons"

const StudentsMore = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [student, setStudent] = useState<StudentType | null>(null)
  const [loading, setLoading] = useState(true)
  const [editMode, setEditMode] = useState(false)
  const [saving, setSaving] = useState(false)

  // Form states
  const [name, setName] = useState("")
  const [surname, setSurname] = useState("")
  const [age, setAge] = useState<string>("")
  const [district, setDistrict] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [study, setStudy] = useState("")
  const [status, setStatus] = useState("O‘qiyapti")
  const [regionId, setRegionId] = useState<string>("")
  const [groupId, setGroupId] = useState<string>("")

  // Select options
  const [regions, setRegions] = useState<{ label: string; value: number }[]>([])
  const [groups, setGroups] = useState<{ label: string; value: number }[]>([])

  // Delete modal states
  const [showModal, setShowModal] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)

  // Regions
  useEffect(() => {
    instance()
      .get("/regions")
      .then(res => {
        setRegions(res.data.data.map((r: RegionType) => ({ label: r.name, value: r.id })))
      })
  }, [])

  // Groups
  useEffect(() => {
    instance()
      .get("/groups")
      .then(res => {
        setGroups(res.data.data.map((g: GroupsType) => ({ label: g.name, value: g.id })))
      })
  }, [])

  // Student details
  useEffect(() => {
    if (id) {
      setLoading(true)
      instance()
        .get(`/students/${id}`)
        .then(res => {
          const s = res.data
          setStudent(s)
          // Form qiymatlari
          setName(s.name || "")
          setSurname(s.surname || "")
          setAge(s.age ? String(s.age) : "")
          setDistrict(s.district || "")
          setPhone(s.phone || "")
          setEmail(s.email || "")
          setStudy(s.study || "")
          setStatus(s.status ? "O‘qiyapti" : "O‘qimayapti")
          setRegionId(s.region?.id ? String(s.region.id) : "")
          setGroupId(s.group?.id ? String(s.group.id) : "")
        })
        .catch(() => toast.error("Studentni olishda xato"))
        .finally(() => setLoading(false))
    }
  }, [id])

  // Delete student
  const confirmDelete = () => {
    if (!id) return
    setDeleteLoading(true)
    instance()
      .delete(`/students/${id}`)
      .then(() => {
        toast.success("Student muvaffaqiyatli o‘chirildi ✅", {
          onClose: () => navigate(-1),
          autoClose: 1000,
        })
      })
      .catch(() => toast.error("Studentni o‘chirishda xato ❌"))
      .finally(() => {
        setDeleteLoading(false)
        setShowModal(false)
      })
  }

  // Update student
  const handleUpdate = () => {
    if (!id) return
    setSaving(true)

    const data = {
      name,
      surname,
      age: age ? Number(age) : undefined,
      district,
      phone,
      email,
      study,
      status: status === "O‘qiyapti",
      region: { connect: { id: Number(regionId) } },
      group: { connect: { id: Number(groupId) } },
    }

    instance()
      .patch(`/students/${id}`, data)
      .then(() => {
        toast.success("Student muvaffaqiyatli yangilandi ✅")
        setEditMode(false)
      })
      .catch(() => toast.error("Studentni yangilashda xato ❌"))
      .finally(() => setSaving(false))
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <Spin size="large" />
      </div>
    )
  }

  if (!student) {
    return <p className="text-center mt-10 text-red-500">Student topilmadi ❌</p>
  }

  return (
    <div className="p-5 flex justify-between gap-5">
      {/* Chap tomonda info */}
      <Card title="Student haqida to‘liq ma’lumot" className="w-[50%] shadow-md">
        {!editMode ? (
          <div className="space-y-2">
            <p><b>ID:</b> {student.studentId}</p>
            <p><b>Ism:</b> {student.name}</p>
            <p><b>Familiya:</b> {student.surname}</p>
            <p><b>Yosh:</b> {student.age}</p>
            <p><b>Viloyat:</b> {student.region?.name}</p>
            <p><b>Tuman:</b> {student.district}</p>
            <p><b>Guruh:</b> {student.group?.name || student.groupId}</p>
            <p><b>Telefon:</b> {student.phone}</p>
            <p><b>Email:</b> {student.email}</p>
            <p>
              <b>Status:</b>{" "}
              {student.status ? (
                <span className="text-green-600 font-semibold">O‘qiyapti</span>
              ) : (
                <span className="text-red-600 font-semibold">O‘qimayapti</span>
              )}
            </p>
            <p><b>O‘qish joyi:</b> {student.study}</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <button onClick={() => navigate(-1)}>
              <ArrowLeftOutlined className="!text-[20px] cursor-pointer hover:scale-[1.1] duration-300" />
            </button>
            <Input value={name} onChange={e => setName(e.target.value)} placeholder="Ism" />
            <Input value={surname} onChange={e => setSurname(e.target.value)} placeholder="Familiya" />
            <Input value={age} onChange={e => setAge(e.target.value)} type="number" placeholder="Yosh" />
            <Input value={district} onChange={e => setDistrict(e.target.value)} placeholder="Tuman" />
            <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Telefon" />
            <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
            <Input value={study} onChange={e => setStudy(e.target.value)} placeholder="O‘qish joyi" />
            <Select
              value={status}
              onChange={setStatus}
              options={[
                { label: "O‘qiyapti", value: "O‘qiyapti" },
                { label: "O‘qimayapti", value: "O‘qimayapti" },
              ]}
            />
            <Select className="w-full" value={regionId} onChange={setRegionId} options={regions} placeholder="Viloyat" />
            <Select className="w-full" value={groupId} onChange={setGroupId} options={groups} placeholder="Guruh" />
          </div>
        )}
      </Card>

      {/* O‘ng tomonda actions */}
      <Card title="Studentga ozgartirish kiritishingiz mumkin" className="w-[40%] shadow-md flex flex-col gap-3">
        {!editMode ? (
          <>
            <div className="flex gap-3">
            <Button danger className="!bg-[]" type="primary" onClick={() => setShowModal(true)} icon={<DeleteFilled />}>
              O‘chirish
            </Button>
            <Button type="primary" icon={<EditFilled />} onClick={() => setEditMode(true)}>
              Yangilash
            </Button>
            </div>
          </>
        ) : (
          <Button type="primary" icon={<SaveFilled />} loading={saving} onClick={handleUpdate}>
            Saqlash
          </Button>
        )}
      </Card>

      {/* Delete modal */}
      <Modal
        cancelText="Qoldirish"
        okText="Albatta o‘chirish"
        okButtonProps={{ type: "primary", className: "!bg-[#bc8e5b]" }}
        confirmLoading={deleteLoading}
        open={showModal}
        onCancel={() => setShowModal(false)}
        onOk={confirmDelete}
        title="O‘chirish tasdiqlansin!"
      >
        <p>Haqiqatan ham ushbu studentni o‘chirib tashlamoqchimisiz?</p>
      </Modal>
    </div>
  )
}

export default StudentsMore
