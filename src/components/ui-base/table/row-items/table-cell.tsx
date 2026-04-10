import type { ReactNode } from "react"

const TableCell : React.FC<{children: ReactNode, className ?: string}> = ({children, className}) => {
    return <td className={`${className} h-13 max-h-13 py-3 pl-4 pr-6 typo-body-medium`}>{children}</td>
}
export default TableCell