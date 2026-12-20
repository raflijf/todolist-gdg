import { Table, Skeleton } from "@heroui/react"

export default function Loading() {
    return (
        Array.from({length : 7}).map((_, i) => (
            <Table.Row className={"h-13"}>
                <Table.Cell><Skeleton className="h-5 w-5"/></Table.Cell>
                <Table.Cell className={"line-through "}><Skeleton className="h-5"/> </Table.Cell>
                <Table.Cell> <Skeleton className="h-5 rounded-full" /> </Table.Cell>
                <Table.Cell >
                <div className="grid grid-cols-3">
                    <Skeleton className="h-7 w-13 rounded-full "/>
                    <Skeleton className="h-7 w-13 rounded-full "/>
                </div>
                </Table.Cell>
            </Table.Row>
        ))
    )
}