// import { useEffect } from "react";
// import axios from "axios";
// import { useTeachers } from "../Context/context";

// const Teachers = () => {
//   const { teachers, setTeachers } = useTeachers();

//   useEffect(() => {
//     axios
//       .get("http://13.60.46.66/api/teachers") // API endpoint
//       .then((res) => {
//         setTeachers(res.data);
//       })
//       .catch((err) => console.error(err));
//   }, [setTeachers]);

//   return (
//     <div className="grid grid-cols-3 gap-4 p-4">
//       {teachers.map((teacher:any) => (
//         <div key={teacher.id} className="p-4 border rounded-lg shadow-md">
//           <img
//             src={teacher.image}
//             alt={teacher.full_name}
//             className="w-32 h-32 object-cover rounded-full mx-auto"
//           />
//           <h2 className="text-xl font-bold text-center mt-2">
//             {teacher.full_name}
//           </h2>
//           <p className="text-center text-gray-600">{teacher.subject}</p>
//           <p className="text-center text-blue-600">{teacher.phone_number}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Teachers;
