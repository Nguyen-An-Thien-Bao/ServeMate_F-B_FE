import type React from 'react';
import type { Item } from '../table/rows/orders-table-row';
import LoadingFallback from '../loading-fallback';
import OrderListItemModalRow from '../table/rows/orderlist-item-table-row';
import Table from '../table/table';
import { OrderListItemModalTable } from '../table/table-header-config';

const OrderListItemModal: React.FC<{ data: Item[] }> = ({ data }) => {
    return (
        <div className="h-[528px] py-4 px-6 flex flex-col gap-4">
            <div className="flex-1 min-h-0 overflow-auto rounded-xl">
                {
                    <Table headerProps={OrderListItemModalTable}>
                        {data
                            ? data?.map((ele: any, idx: number) => (
                                  <OrderListItemModalRow idx={idx} key={idx} data={ele} />
                              ))
                            : 'Data Not Found'}
                    </Table>
                }
            </div>
        </div>
    );
};

export default OrderListItemModal;
