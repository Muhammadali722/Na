import { Input, Select } from "antd"
import { CreateCaption } from "../../../components"
import { useEffect, useState } from "react"
import { instance } from "../../../hooks"
import type { StackType } from "../../../@types/StackType"
import type { RegionType } from "../../../@types/RegionType"
import { toast } from "react-toastify"
import { useNavigate, useParams } from "react-router-dom"

const TeacherCreate = () => {
    const { id } = useParams()
    const [loading, setLoading] = useState<boolean>(false)
    const [editMode, setEditMode] = useState<boolean>(false)
    const navigate = useNavigate()
    
    // Teacher data states
    const [name, setName] = useState<string>("")
    const [surname, setSurname] = useState<string>("")
    const [age, setAge] = useState<string>("")
    const [district, setDistrict] = useState<string>("")
    // const [statusId, setStatusId] = useState<string>("")
    const [experience, setExperience] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [number, setNumber] = useState<string>("")
    const [gender, setGender] = useState<string>("")
    const [study, setStudy] = useState<string>("")
    const [isMarried, setIsMarried] = useState<string>("")

    // API data states
    const [stacks, setStacks] = useState<{label: string, value: number}[]>([])
    // const [stackId, setStackId] = useState<string>("")
    // const [regionId, setRegionId] = useState<string>("")
    const [regions, setRegions] = useState<{label: string, value: number}[]>([])
    const [workList, setWorkList] = useState<{label: string, value: number}[]>([])
    // const [workCompanyIds, setWorkCompanyIds] = useState<string>("")
    const [status, setStatus] = useState<{label: string, value: number}[]>([])
    
    const [stackId, setStackId] = useState<number | null>(null)
const [regionId, setRegionId] = useState<number | null>(null)
const [statusId, setStatusId] = useState<number | null>(null)
const [workCompanyIds, setWorkCompanyIds] = useState<number[]>([])

    // Get all stacks
    useEffect(() => {
        instance()
            .get('/stacks')
            .then(res => {
                setStacks(
                    res.data.data.map((item: StackType) => ({
                        label: item.name,
                        value: item.id
                    }))
                )
            })
            .catch(error => {
                console.error("Error fetching stacks:", error)
                toast.error("Yo'nalishlarni yuklashda xatolik")
            })
    }, [])

    // Get all regions
    useEffect(() => {
        instance()
            .get('/regions')
            .then(res => {
                setRegions(
                    res.data.data.map((item: RegionType) => ({
                        label: item.name,
                        value: item.id
                    }))
                )
            })
            .catch(error => {
                console.error("Error fetching regions:", error)
                toast.error("Viloyatlarni yuklashda xatolik")
            })
    }, [])

    // Get all work companies
    useEffect(() => {
        instance()
            .get('/work-lists')
            .then(res => {
                setWorkList(
                    res.data.data.map((item: StackType) => ({
                        label: item.name,
                        value: item.id
                    }))
                )
            })
            .catch(error => {
                console.error("Error fetching work lists:", error)
                toast.error("Ish joylarini yuklashda xatolik")
            })
    }, [])

    // Get all statuses
    useEffect(() => {
        instance()
            .get('/status')
            .then(res => {
                setStatus(
                    res.data.data.map((item: RegionType) => ({
                        label: item.name,
                        value: item.id
                    }))
                )
            })
            .catch(error => {
                console.error("Error fetching statuses:", error)
                toast.error("Statuslarni yuklashda xatolik")
            })
    }, [])

    useEffect(() => {
        if (id) {
            setEditMode(true)
            setLoading(true)
            instance()
                .get(`/teachers/${id}`) 
                .then(res => {
                    
                    const teacher = res.data.data
                    console.log(res);
                    
                })
                
                .finally(() => {
                    setLoading(false)
                })
        }
    }, [id])

    // function handleCreateTeacher(e: React.FormEvent<HTMLFormElement>) {
    //     e.preventDefault()
    //     setLoading(true)
    
    //     if (!name || !surname || !stackId || !regionId) {
    //         toast.error("Iltimos, barcha majburiy maydonlarni to'ldiring")
    //         setLoading(false)
    //         return
    //     }
    
    //     const data = {
    //         name,
    //         surname,
    //         age: age ? Number(age) : undefined,
    //         district: district || undefined,
    //         experience: experience || undefined,
    //         gender: gender || undefined,
    //         email: email || undefined,
    //         phone: number,
    //         isMerried: isMarried === "Ha" ? "ha" : "yoq",
    //         study: study || undefined,
            
    //         // ✅ Relationlarni to‘g‘ri yuborish
    //         stack: stackId ? { connect: { id: Number(stackId) } } : undefined,
    //         region: regionId ? { connect: { id: Number(regionId) } } : undefined,
    //         status: statusId ? { connect: { id: Number(statusId) } } : undefined,
    //         workCompanies: workCompanyIds
    //           ? { connect: [{ id: Number(workCompanyIds) }] }
    //           : undefined,
    //       }
    
    //     const request = editMode 
    //         ? instance().patch(`/teachers/${id}`, data)  // ✅ PUT emas PATCH
    //         : instance().post("/teachers", data)
    
    //     request
    //         .then(() => {
    //             toast.success(editMode ? "Muvaffaqiyatli yangilandi" : "Muvaffaqiyatli qo'shildi", {
    //                 onClose: () => navigate(-1),
    //                 autoClose: 1000,
    //             })
    //         })
    //         .catch(error => {
    //             console.error("Error saving teacher:", error)
    //             if (error.response?.data?.message) {
    //                 if (Array.isArray(error.response.data.message)) {
    //                     error.response.data.message.forEach((msg: string) => toast.error(msg))
    //                 } else {
    //                     toast.error(error.response.data.message)
    //                 }
    //             } else {
    //                 toast.error("Xatolik yuz berdi")
    //             }
    //         })
    //         .finally(() => {
    //             setLoading(false)
    //         })
    // }
    function handleCreateTeacher(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
      
        if (!name || !surname || !stackId || !regionId) {
          toast.error("Iltimos, barcha majburiy maydonlarni to'ldiring")
          setLoading(false)
          return
        }
      
        const data = {
          name,
          surname,
          age: age ? Number(age) : undefined,
          district: district || undefined,
          experience: experience || undefined,
          gender: gender || undefined,
          email: email || undefined,
          phone: number,
          isMerried: isMarried === "Ha" ? "ha" : "yoq",
          study: study || undefined,
      
          // ✅ To‘g‘ri tiplar
          stackId: stackId ?? undefined,
          regionId: regionId ?? undefined,
          statusId: statusId ?? undefined,
          workCompanyIds: [workCompanyIds]
        }
      
        const request = editMode
          ? instance().patch(`/teachers/${id}`, data)
          : instance().post("/teachers", data)
      
        request
          .then(() => {
            toast.success(editMode ? "Muvaffaqiyatli yangilandi" : "Muvaffaqiyatli qo'shildi", {
              onClose: () => navigate(-1),
              autoClose: 1000,
            })
          })
          .catch(error => {
            console.error("Error saving teacher:", error)
            if (error.response?.data?.message) {
              if (Array.isArray(error.response.data.message)) {
                error.response.data.message.forEach((msg: string) => toast.error(msg))
              } else {
                toast.error(error.response.data.message)
              }
            } else {
              toast.error("Xatolik yuz berdi")
            }
          })
          .finally(() => {
            setLoading(false)
          })
      }

    return (
        <form autoCapitalize="off" onSubmit={handleCreateTeacher} className="p-5">
            <CreateCaption isLoading={loading} title={editMode ? "Ustozni tahrirlash" : "Yangi ustoz"} />
            <div className="flex mt-5 justify-between">
                <div className="w-[45%] flex flex-col gap-5">
                    <Input 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        allowClear 
                        placeholder="Ustozni Ismini yozing" 
                        size="large" 
                        required
                    />
                    <Input 
                        value={surname} 
                        onChange={(e) => setSurname(e.target.value)} 
                        allowClear 
                        placeholder="Ustozning Familiyasini yozing" 
                        size="large" 
                        required
                    />
                    <Input 
                        value={age} 
                        type="number" 
                        onChange={(e) => setAge(e.target.value)} 
                        allowClear 
                        placeholder="Ustozning yoshini yozing" 
                        size="large" 
                    />
                    <Select 
                        onChange={setGender} 
                        value={gender} 
                        showSearch 
                        allowClear 
                        className="!w-full" 
                        size="large" 
                        placeholder="Jinsini tanlang" 
                        optionFilterProp="label" 
                        options={[
                            {label: "Erkak", value: "Erkak"}, 
                            {label: "Ayol", value: "Ayol"}
                        ]}
                    />
                    <Select 
                        onChange={setIsMarried} 
                        value={isMarried} 
                        showSearch 
                        allowClear 
                        className="!w-full" 
                        size="large" 
                        placeholder="Oilaviy holati" 
                        optionFilterProp="label" 
                        options={[
                            {label: "Turmush qurgan", value: "Ha"}, 
                            {label: "Turmush qurmagan", value: "Yoq"}
                        ]}
                    />
                    <Input 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        allowClear 
                        placeholder="Ustozni elektron pochtasini yozing" 
                        size="large" 
                        type="email"
                    />
                    <Input 
                        value={number} 
                        onChange={(e) => setNumber(e.target.value)} 
                        allowClear 
                        placeholder="Ustozni telefon raqamini yozing" 
                        size="large" 
                    />
                </div>
                <div className="w-[45%] flex flex-col gap-5">
                    <Select 
                        onChange={setStackId} 
                        value={stackId} 
                        showSearch 
                        allowClear 
                        className="!w-full" 
                        size="large" 
                        placeholder="Yo'nalish tanlang" 
                        optionFilterProp="label" 
                        options={stacks}
                        // required
                    />
                    <Select 
                        onChange={setRegionId} 
                        value={regionId} 
                        showSearch 
                        allowClear 
                        className="!w-full" 
                        size="large" 
                        placeholder="Viloyat tanlang" 
                        optionFilterProp="label" 
                        options={regions}
                        // required
                    />
                    <Input 
                        value={district} 
                        onChange={(e) => setDistrict(e.target.value)} 
                        allowClear 
                        placeholder="Tuman yozing" 
                        size="large" 
                    />
                    <Select 
                        onChange={setStatusId} 
                        value={statusId} 
                        showSearch 
                        allowClear 
                        className="!w-full" 
                        size="large" 
                        placeholder="Lavozim tanlang" 
                        optionFilterProp="label" 
                        options={status}
                    />
                    <Input 
                        value={experience} 
                        onChange={(e) => setExperience(e.target.value)} 
                        allowClear 
                        placeholder="Tajriba (yil)" 
                        size="large" 
                        type="number"
                    />
                    <Input 
                        value={study} 
                        onChange={(e) => setStudy(e.target.value)} 
                        allowClear 
                        placeholder="Ustozni o'qigan joyini yozing" 
                        size="large" 
                    />
                    <Select 
                    //  mode="multiple"
                        onChange={setWorkCompanyIds} 
                        value={workCompanyIds} 
                        showSearch 
                        allowClear 
                        className="!w-full" 
                        size="large" 
                        placeholder="Ish joyini tanlang" 
                        optionFilterProp="label" 
                        options={workList}
                    />
                </div>
            </div>
            <div className="mt-5">
                <button 
                    type="submit" 
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md"
                    disabled={loading}
                >
                    {editMode ? "Yangilash" : "Qo'shish"}
                </button>
            </div>
        </form>
    )
}

export default TeacherCreate