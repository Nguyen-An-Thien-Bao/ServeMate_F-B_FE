import { ChipTag } from "../row-items/chip/chip-tag";
import { useState } from "react";
import CustomModal from "../../modal";

import ProductUsedByModal from "../../modal/product-usedBy-modal";
import ProductMediaModal from "../../modal/product-media-modal";
import ModalCell from "../row-items/modal-cell";
import TableCell from "../row-items/table-cell";
import type { IProduct } from "../../../../types";
import { formatDateTime } from "../../../../utils/timeConvert";

interface ProductRowProps {
  data: IProduct
  idx: number
}

type ModalType = "usedBy" | "media" | null;

const ProductRow : React.FC<ProductRowProps> = ({data, idx}) => {
  const [modalType, setModalType] = useState<ModalType>(null);

  const isArchive = data.state === "archived" && data.used_by > 0

    return <tr  className={` ${isArchive ? "bg-[#FAE6E6]" : "even:bg-fill-primary"}`}>
      <TableCell>{idx< 10 ? `0${idx}` : idx}</TableCell>

      <TableCell>
        <img className="w-7 aspect-square object-cover" src={data.thumbnail} alt=""/>
      </TableCell>

      <TableCell className="max-w-60">{data.name}</TableCell>

      <TableCell>{data.price} ¥</TableCell>

      <TableCell className="capitalize">
        <ChipTag label={data.temperature === 0 ? "cool" : data.temperature === 1 ? "hot" : "normal"} />
      </TableCell>

      <TableCell>{data.shape} ml</TableCell>

      <TableCell className="capitalize">
        <ChipTag label={data.state.toLowerCase()} />
      </TableCell>

      <TableCell>
        <ModalCell 
            label={data.used_by < 10 ? `0${data.used_by}` : data.used_by}
            setOpen={() => setModalType("usedBy")} 
        >
         {modalType === "usedBy" && (
            <CustomModal className={`max-w-[720px]`} footer={false} modalName={"Used By"} open onClose={() => setModalType(null)}>
              <ProductUsedByModal id={data.id}/>
            </CustomModal>
          )}
        </ModalCell>
      </TableCell>

      <TableCell>
         <ModalCell 
            label={"Media"}
            setOpen={() => setModalType("media")} 
        >
          {modalType === "media" && (
            <CustomModal className={`max-w-[720px]`} modalName={"Media"} open onClose={() => setModalType(null)}>
              <ProductMediaModal />
            </CustomModal>
          )}
        </ModalCell>
      </TableCell>

      <TableCell>{formatDateTime(data.updatedAt)}</TableCell>

      <TableCell>{data.start_date}</TableCell>

      <TableCell>{data.start_date}</TableCell>
    </tr>
}

export default ProductRow