import { createContext, useContext } from "react";
// Muhammadali

export interface StudentsType {
  id: number;
  name: string;
  surname: string;
  age: number;
  region: string;
  img: string;
}
interface StudentContextType {
  students: StudentsType[];
  setStudents: React.Dispatch<React.SetStateAction<StudentsType[]>>;
}
const StudentContext = createContext<StudentContextType | undefined>(undefined);
export const useStudents = (): StudentContextType => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error("useStudents");
  }
  return context;
};
