import { formatDateTime } from "../../../../utils/timeConvert";
import TableCell from "../row-items/table-cell";

interface LogsProps {
    data: {
        id: number,
        user: {
            id: number,
            role: string,
            username: string,
            created_by: any,
            email: string,
        },
        tenant: {
            id: number,
            role: string,
            username: string,
            created_by: any,
            email: string,
        },
        action: string,
        message: string,
        endpoint: string,
        method: string,
        level: string,
        ip_address: string,
        created_at: string,
    }
    idx:number
}

const LogsRow : React.FC<LogsProps> = ({data, idx}) => {
    return <tr  className={`even:bg-fill-primary max-h-21.5`}>
        <TableCell>{data.id < 10 ? `0${data.id}` : data.id}</TableCell>

        <TableCell>{data?.user?.username}</TableCell>

        <TableCell>{data?.user?.email}</TableCell>

        <TableCell>{data?.tenant?.username}</TableCell>

        <TableCell>{data?.tenant?.email}</TableCell>

        <TableCell>{data.level}</TableCell>

        <TableCell>{data.method}</TableCell>

        <TableCell>{data.endpoint}</TableCell>

        <TableCell>{data.ip_address}</TableCell>

        <TableCell>{formatDateTime(data.created_at)}</TableCell>

        {/* <TableCell className="whitespace-pre-line">{data.detail}</TableCell> */}
        
        {/* <TableCell className="">{data.createdBy}</TableCell> */}
    </tr>
}

export default LogsRow