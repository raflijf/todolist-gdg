import { Chip } from "@heroui/react"

export default function Status({value = 'PENDING'}) {
    const chip = {
        PENDING : <Chip className=" select-none bg-gray-500">Pending</Chip>,
        INPROGRESS : <Chip className=" select-none bg-blue-500" >In Progress</Chip>,
        COMPLETED : <Chip className=" select-none bg-green-500" >Completed</Chip>,
        CANCEL : <Chip className=" select-none bg-red-500" >Cancel</Chip>,
    }
    return chip[value]
}