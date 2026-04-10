import React from "react"
import type { ColumnProps } from "./table-header"
import { TableHeader } from "./table-header"


export interface TableProps {
  headerProps: ColumnProps[];
  children?:  React.ReactNode
}

const Table : React.FC<TableProps> = ({headerProps, children}) => {
    return <table className="rounded-t-xl overflow-hidden h-auto w-full table-fixed">
        <TableHeader headerNames={headerProps}/>
        <tbody>
            {
              children
            }
        </tbody>
    </table>
}

export default Table