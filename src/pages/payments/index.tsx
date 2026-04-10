import { useEffect, useState } from 'react';
import { CustomDropdown } from '../../components/ui-base/dropdown/base-dropdown';
import { CustomSearchInput } from '../../components/ui-base/base-search-input';
import { paymentsTableHeader } from '../../components/ui-base/table/table-header-config';
import { PAGINATION_OPTIONS } from '../../constants';
import Table from '../../components/ui-base/table/table';
import Pagination from '../../components/ui-base/pagination/pagination';
import { useDebounce } from '../../hooks/use-debounce';
import { useGetPaymentList } from '../../services/payments-service';
import LoadingFallback from '../../components/ui-base/loading-fallback';
import PaymentsRow from '../../components/ui-base/table/rows/payments-table-row';
import { usePageTitle } from '../../hooks/use-page-title';

function PaymentPage() {
    usePageTitle('Payment');

    const [numberOfItem, setNumberOfItem] = useState<number>(20);
    const [textSearch, setTextSearch] = useState<string>('');
    const [page, setPage] = useState<number>(1);
    const textSearchDebounce = useDebounce(textSearch, 400);
    const finalPage = textSearchDebounce ? 1 : page;
    const { data, isLoading } = useGetPaymentList(finalPage, numberOfItem, textSearchDebounce);

    console.log(data);

    useEffect(() => {
        setPage(1);
    }, [textSearch]);

    return (
        <div className="flex flex-col h-full gap-y-4">
            <div className="shrink-0 h-10">
                <h3 className="typo-h3 text-fill-white">Payment Management</h3>
            </div>

            <div className="flex flex-col flex-1 min-h-0 bg-bg-white p-4 rounded-3xl gap-y-2">
                <div className="shrink-0 lg:h-8 flex flex-col lg:flex-row justify-start items-start lg:items-center gap-y-2 gap-x-6">
                    <CustomSearchInput
                        value={textSearch}
                        onChange={setTextSearch}
                        width={300}
                        size="small"
                        placeholder="Search"
                    />

                    <div className="grid grid-cols-2 gap-2 lg:flex lg:items-center lg:gap-x-3 w-full lg:w-auto">
                        {/* <SingleDropdown placeholder="Activity" width={92} options={[]}/>
              <SingleDropdown placeholder="Created by" width={116} options={[]}/>
              <DateRangeDropdown/> */}
                    </div>
                </div>

                <div className="flex-1 min-h-0 overflow-auto rounded-xl">
                    {isLoading ? (
                        <LoadingFallback />
                    ) : data && data.results ? (
                        <Table headerProps={paymentsTableHeader}>
                            {data?.results?.map((ele: any, idx: any) => (
                                <PaymentsRow key={idx} idx={idx} data={ele} />
                            ))}
                        </Table>
                    ) : (
                        <p>Data Not Found</p>
                    )}
                </div>

                <div className="h-8 flex gap-6 items-center justify-between">
                    <p className="text-text-black-high/60 text-xs font-medium leading-4">
                        Total<span className="ml-2 font-semibold text-text-black-medium">{data?.count}</span>
                    </p>

                    <div className="flex gap-x-6">
                        <CustomDropdown
                            options={PAGINATION_OPTIONS}
                            value={numberOfItem}
                            onChange={(e) => {
                                setPage(1);
                                setNumberOfItem(e.target.value);
                            }}
                            size="small"
                            width={63}
                        />
                        <Pagination count={data?.count} pageSize={numberOfItem} page={page} onChange={setPage} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaymentPage;
