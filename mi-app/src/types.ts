

export interface Location{
    id:number
    name:string
    building:string
    floor:number
    status:string
    description:string
}

export interface PageResponse<T>{
    location: Location[]
    page: number
    size: number
    totalItems:number
    totalPages:number

}