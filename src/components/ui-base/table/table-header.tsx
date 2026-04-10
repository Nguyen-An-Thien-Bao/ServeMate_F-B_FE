import React from "react";

export interface ColumnProps {
    label: string;
    width: number | string;
}

export interface TableHeaderProps {
    headerNames: ColumnProps[];
}

const TableHeader : React.FC<TableHeaderProps> = ({headerNames}) => {
    return <thead className="bg-fill-secondary border-b border-b-stroke-gray-quaternary select-none">
        <tr className="">
            {headerNames.map((ele, idx) => {
            return <th 
                    style={{width: ele.width, maxWidth: ele.width}} 
                    className="h-full py-2 pl-4 pr-6 capitalize text-left typo-body-medium text-black/60 whitespace-nowrap" 
                    key={idx}>{ele.label}
            </th>
        })}
        </tr>
    </thead>
}


export { TableHeader }
