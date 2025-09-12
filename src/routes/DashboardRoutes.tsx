import { Route, Routes } from 'react-router-dom'
import { PATH } from '../components'
import {
	// Muhammadali
	DashboardHome,
	GroupCreate,
	Groups,
	StackMore,
	Stacks,
	StacksCreate,
	Students,
	Teachers,
} from '../pages'
import { Header, Navbar } from '../modules'
import { useState } from 'react'
import TeacherCreate from '../pages/dashboard/teachers/TeacherCreate'
import StudentsCreate from '../pages/dashboard/students/StudentsCreate'
import StudentsMore from '../pages/dashboard/students/StudentsMore'
import TeachersMore from '../pages/dashboard/teachers/TeachersMore'
import Room from '../pages/dashboard/rooms/Room'
import GroupMore from '../pages/dashboard/Group/GroupMore'

const DashboardRoutes = () => {
	const [collapse, setCollapse] = useState<boolean>(false)
	const routeList = [
		{ id: 1, path: PATH.stacks, element: <Stacks /> },
		{ id: 2, path: PATH.groups, element: <Groups /> },
		{ id: 3, path: PATH.teachers, element: <Teachers /> },
		{ id: 3, path: PATH.students, element: <Students /> },
		{ id: 5, path: PATH.home, element: <DashboardHome /> },
		{ id: 6, path: PATH.stacksCreate, element: <StacksCreate /> },
		{ id: 7, path: PATH.stacksUpdate, element: <StacksCreate /> },
		{ id: 8, path: PATH.stacksMore, element: <StackMore /> },
		{ id: 9, path: PATH.groupsCreate, element: <GroupCreate /> },
		{ id: 10, path: PATH.teachersCreate, element: <TeacherCreate /> },
		{ id: 11, path: PATH.studentsCreate, element: <StudentsCreate /> },
		{ id: 12, path: PATH.studentsMore, element: <StudentsMore /> },
		{ id: 13, path: PATH.teachersMore, element: <TeachersMore /> },
		{ id: 14, path: PATH.rooms, element: <Room /> },
		{ id: 15, path: PATH.groupMore, element: <GroupMore />},
		{ id: 16, path: PATH.teachersUpdate, element: <TeacherCreate />},
		{ id: 16, path: PATH.studentsUpdate, element: <StudentsCreate />},
	]
	return (
		<div className='flex'>
			<Navbar collapse={collapse} />
			<div className={`${collapse ? 'w-full' : 'w-[82%]'} overflow-y-auto h-[100vh] `}>
				<Header setCollapse={setCollapse} collapse={collapse} />
				<Routes>
					{routeList.map(item => (
						<Route key={item.id} path={item.path} element={item.element} />
					))}
				</Routes>
			</div>
		</div>
	)
}

export default DashboardRoutes