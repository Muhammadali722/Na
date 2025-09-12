// import { ArrowLeftOutlined } from "@ant-design/icons"
// import { useNavigate } from "react-router-dom"

// const Room = () => {
//   const navigate = useNavigate()
//   return (
//     <div className="p-5">
//       <button className="!text-[22px]" onClick={() => navigate(-1)}>
//     <ArrowLeftOutlined className='!text-[20px] cursor-pointer hover:scale-[1.1] duration-300' />
//   </button>
//       <div></div>
//     </div>
//   )
// }

// export default Room

import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { API, instance } from '../../../hooks'
import type { StackType } from '../../../@types/StackType'
import type { TeacherType } from '../../../@types/TeacherType'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { Button, Card, Spin } from 'antd'
import { CustomTable } from '../../../components'
import type { GroupsType } from '../../../@types/GroupType'

const StackMore = () => {
  const {id} = useParams()
  const navigate = useNavigate()

  const [stackData, setStackData] = useState<StackType>()
  const [teachers, setTeachers] = useState<TeacherType[]>([])
  const [groups, setGroups] = useState<GroupsType[]>([])
  const [loading, setLoading] = useState(true)
  const groupColumns = [
    { title: 'ID', dataIndex: 'key' },
    { title: 'Guruh nomi', dataIndex: 'name' },
    { title: 'Xona', dataIndex: 'roomName' },
    { title: "Yo'nalish", dataIndex: 'stackName' },
  ]
  // get all Groups
	useEffect(() => {
		instance()
			.get('/groups', {
			})
			.then(res => {
				setGroups(
					res.data.data.map((item: GroupsType, index: number) => {
						item.key = index + 1
						item.roomName = item.room.name
						item.stackName = item.stack.name
						return item
					})
				)
			})
			.finally(() => {
				setLoading(false)
			})
	},[])
  // get all Stack 
	useEffect(() => {
		instance()
			.get('/stacks')
			.then(res => {
				setStackData(
					res.data.data.map((item: StackType) => {
						item.label = item.name
						item.value = item.id
						return item
					})
				)
			})
			.finally(() => {
				setLoading(false)
			})
	}, [])
	//  get all Teachers
	useEffect(() => {
		instance()
			.get('/teachers', {
			})
			.then(res => {
				setTeachers(
					res.data.data.map((item: TeacherType) => {
						item.label = `${item.name} - ${item.surname}`
						item.value = item.id
						return item
					})
				)
			})
			.finally(() => {
				setLoading(false)
			})
	}, [])

  if (loading) return <Spin fullscreen />

  return (
    <div className="p-5">
      <button className="!text-[22px]" onClick={() => navigate(-1)}></button>
      <div className="flex items-center gap-3 mb-5">
        <Button onClick={() => navigate(-1)} icon={<ArrowLeftOutlined />} />
        <h2 className="text-xl font-semibold">{stackData?.name}</h2>
      </div>

      {/* Stack ma'lumotlari */}
      <div className="flex gap-10 mb-8">
        <ul className="p-5 border rounded-md w-1/2 space-y-3">
          <li><b>ID:</b> {stackData?.id}</li>
          <li><b>Yo‘nalish nomi:</b> {stackData?.name}</li>
          <li><b>Yaratilgan:</b> {stackData?.createdAt?.split('T')[0]}</li>
        </ul>
        <img
          src={`${API}/file/${stackData?.image}`}
          alt="Stack Picture"
          className="rounded-md object-cover"
          width={300}
        />
      </div>

      {/* Teacherlar */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Ustozlar</h3>
        <div className="grid grid-cols-2 gap-5">
          {teachers.map((teacher: TeacherType) => (
            <Card key={teacher.id} title={`${teacher.name} ${teacher.surname}`}>
              <p><b>Email:</b> {teacher.email}</p>
              <p><b>Telefon:</b> {teacher.phone}</p>
              <p><b>Lavozim:</b> {teacher.status?.name}</p>
              <p><b>Kompaniyalar:</b> {teacher.workCompanies.map(w => w.workCompany.name).join(', ')}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Groups */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Guruhlar</h3>
        <CustomTable data={groups} columns={groupColumns} />
      </div>
    </div>
  )
}

export default StackMore
