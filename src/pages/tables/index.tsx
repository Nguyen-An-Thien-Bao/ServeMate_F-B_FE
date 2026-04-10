import { useEffect, useState } from 'react';
import { CustomDropdown } from '../../components/ui-base/dropdown/base-dropdown';
import { CustomSearchInput } from '../../components/ui-base/base-search-input';
import { tablesTableHeader } from '../../components/ui-base/table/table-header-config';
import { PAGINATION_OPTIONS } from '../../constants';
import Table from '../../components/ui-base/table/table';
import Pagination from '../../components/ui-base/pagination/pagination';
import SearchCheckBoxDropdown from '../../components/ui-base/dropdown/search-checkbox-dropdown';
// import SingleDropdown from "../../components/ui-base/dropdown/single-dropdown";
// import SearchListDropdown from "../../components/ui-base/dropdown/search-list-dropdown";
import { usePageTitle } from '../../hooks/use-page-title';

// Mock-data
import BaseButton from '../../components/ui-base/base-button';
import { ROUTE_PATHS } from '../../routes/route-path';
import { useNavigate } from 'react-router-dom';
import { useDebounce } from '../../hooks/use-debounce';
import { useDeleteTable, useGetTable } from '../../services/tables-service';
import LoadingFallback from '../../components/ui-base/loading-fallback';
import TableRow from '../../components/ui-base/table/rows/tables-table-row';
import { handleExportAll } from '../../utils/exportPDF';

function TablePage() {
    usePageTitle('Tables');
    const [numberOfItem, setNumberOfItem] = useState<number>(20);
    const [textSearch, setTextSearch] = useState<string>('');
    const textSearchDebounce = useDebounce(textSearch, 400);
    // const [temperature, setTemperature] = useState<string | undefined>();
    const [page, setPage] = useState<number>(1);
    const finalPage = textSearchDebounce ? 1 : page;
    const { data, isLoading } = useGetTable(finalPage, numberOfItem, textSearchDebounce);
    const { mutate: deleteMenuItem, isPending: isUpdating } = useDeleteTable();
    const navigate = useNavigate();

    useEffect(() => {
        setPage(1);
    }, [textSearch]);

    const handleCreateModel = () => {
        navigate(`${ROUTE_PATHS.TABLE_CREATE}`);
    };

    return (
        <div className="flex flex-col h-full gap-y-4">
            <div className="h-10 flex justify-between items-center ">
                <div className="flex items-center gap-x-2">
                    <h3 className="mb-1 typo-h3 text-fill-white ">Table Management</h3>
                </div>
                <div className="flex gap-x-4 items-center justify-end">
                    <BaseButton
                        onClick={() => handleExportAll(data?.results)}
                        className="text-sm! w-36 py-3.5 h-10 font-semibold!"
                        bsize="sm"
                    >
                        Export All QR
                    </BaseButton>
                    <BaseButton
                        onClick={handleCreateModel}
                        className="text-sm! w-36 py-3.5 h-10 font-semibold!"
                        bsize="sm"
                    >
                        Create Table
                    </BaseButton>
                </div>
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
                        {/* <SingleDropdown placeholder="Status" width={87} options={DEVICE_STATUS} value={statusValue} setValue={setStatusValue}/> */}

                        {/* <SearchListDropdown placeholder="Layout" width={89} options={[
                  "Layout 0001", "Layout 0002", "Layout 0003", "Layout 0005",
                  "Layout 0007", "Layout 0009", "Layout 0010", "Layout 0011"
              ]}/>

              <SearchListDropdown placeholder="Model" width={85} options={[
                  "Model-A001", "Model-A002", "Model-A002", "Model-B002",
                  "Model-C001", "	Model-D001", "	Model-D002", "	Model-D003"
              ]}/> */}

                        <SearchCheckBoxDropdown
                            placeholder="Area"
                            width={77}
                            options={[
                                'Kyoto',
                                'Iwate',
                                'Fukushima',
                                'Nagano',
                                'Hokkaido',
                                'Tokyo',
                                'Kanto',
                                'Kansai',
                                'Shikoku',
                                'Okinawa',
                            ]}
                        />

                        {/* <SingleDropdown placeholder="Confirm" width={97} options={DEVICE_CONFIRM}  value={confirm} setValue={setConfirm}/> */}
                    </div>
                </div>

                <div className="flex-1 min-h-0 overflow-auto rounded-xl">
                    {isLoading ? (
                        <LoadingFallback />
                    ) : data && data.results ? (
                        <Table headerProps={tablesTableHeader}>
                            {data?.results.map((ele: any, idx: any) => (
                                <TableRow
                                    key={idx}
                                    idx={idx}
                                    data={ele}
                                    onDelete={(id) => deleteMenuItem(id)}
                                    onEdit={(id) => navigate(`${ROUTE_PATHS.TABLE}/${id}`)}
                                />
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

export default TablePage;
