// export interface StudentType {
//     studentId: number
//     name: string
//     surname: string
//     age: number
//     groupId: number
//     regionId: number
//     district: string
//     study: string
//     phone: string
//     email: string
//     status: string
//     img?: string
//     label?: string
//     value?: string
//     key?: number
//     groupName?: string
// }

export interface StudentType {
    studentId: number
    name: string
    surname: string
    age: number
    groupId: number
    regionId: number
    district: string
    study: string
    phone: string
    email: string
    status: boolean   // ✅ string emas, boolean
    img?: string
    label?: string
    value?: string
    key?: number
    groupName?: string
    itemid?:string
}
