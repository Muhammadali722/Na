import { createContext, useState, useContext, ReactNode } from "react";
import initialStudents from "../StudentsListFile/StudentsList";
// import { StudentsType } from "../@types/StudentsType";

export  interface StudentsType {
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

export const StudentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<StudentsType[]>(initialStudents);

  return (
    <StudentContext.Provider value={{ students, setStudents }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudents = (): StudentContextType => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error("useStudents must be used within a StudentProvider");
  }
  return context;
};
