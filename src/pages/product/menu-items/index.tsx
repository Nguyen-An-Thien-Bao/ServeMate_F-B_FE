import { useEffect, useState } from 'react';
import { CustomDropdown } from '../../../components/ui-base/dropdown/base-dropdown';
import { CustomSearchInput } from '../../../components/ui-base/base-search-input';
import Table from '../../../components/ui-base/table/table';
import { menuItemTableHeader } from '../../../components/ui-base/table/table-header-config';
import Pagination from '../../../components/ui-base/pagination/pagination';
import { PAGINATION_OPTIONS } from '../../../constants';
import { usePageTitle } from '../../../hooks/use-page-title';

import LoadingFallback from '../../../components/ui-base/loading-fallback';
import { useDebounce } from '../../../hooks/use-debounce';
import { ROUTE_PATHS } from '../../../routes/route-path';
import { useNavigate } from 'react-router-dom';
import BaseButton from '../../../components/ui-base/base-button';
import { useDeleteMenuItem, useGetMenuItemList } from '../../../services/products-service';
import MenuItemRow from '../../../components/ui-base/table/rows/menuItem-table-row';
import SearchListDropdown from '../../../components/ui-base/dropdown/search-list-dropdown';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../redux/store';
import { useCategories } from '../../../services/categories-service';

function MenuItemPage() {
    usePageTitle('Categories');
    const [numberOfItem, setNumberOfItem] = useState<number>(20);
    const [textSearch, setTextSearch] = useState<string>('');
    // const [temperature, setTemperature] = useState<string | undefined>();
    const [categoryId, setCategoryId] = useState<number | null>(null);
    const [page, setPage] = useState<number>(1);
    const textSearchDebounce = useDebounce(textSearch, 400);
    const finalPage = textSearchDebounce ? 1 : page;
    const { data, isLoading } = useGetMenuItemList(finalPage, numberOfItem, textSearchDebounce);
    const { mutate: deleteMenuItem, isPending: isUpdating } = useDeleteMenuItem();
    const { data: categoryData, isLoading: categoryLoading } = useCategories(1);
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    const options =
        categoryData?.results
            ?.filter((ele: any) => ele.belong_to.id.toString() == userId)
            .map((ele: any) => ({ id: ele.id, name: ele.name })) || [];

    const navigate = useNavigate();
    console.log(data);

    const handleCreateMenuItem = () => {
        navigate(`${ROUTE_PATHS.MENUITEMS_CREATE}`);
    };

    useEffect(() => {
        setPage(1);
    }, [textSearch]);

    return (
        <div className="flex flex-col h-full gap-y-4">
            <div className="h-10 flex justify-between items-center ">
                <div className="flex items-center gap-x-2">
                    <h3 className="mb-1 typo-h3 text-fill-white ">Menu Item Management</h3>
                </div>
                <div className="flex gap-x-4 items-center justify-end">
                    <BaseButton
                        onClick={handleCreateMenuItem}
                        className="text-sm! w-50 py-3.5 h-10 font-semibold!"
                        bsize="sm"
                        startIcon={<img src="/icons/Add.png" alt="" />}
                    >
                        Create Menu Item
                    </BaseButton>
                </div>
            </div>

            <div className="flex flex-col flex-1 min-h-0 bg-bg-white p-4 rounded-3xl gap-y-3">
                <div className="shrink-0 lg:h-8 flex flex-col lg:flex-row lg:items-center gap-y-2 lg:gap-x-6">
                    <CustomSearchInput
                        value={textSearch}
                        onChange={setTextSearch}
                        width={300}
                        size="small"
                        placeholder="Search"
                    />
                    {/* <SearchListDropdown
                        placeholder="Select category"
                        width={200}
                        options={options || []}
                        value={categoryId}
                        onChange={(val) => setCategoryId(val)}
                    /> */}
                </div>

                <div className="flex-1 min-h-0 overflow-auto rounded-xl">
                    {isLoading ? (
                        <LoadingFallback />
                    ) : data && data.results ? (
                        <Table headerProps={menuItemTableHeader}>
                            {data?.results.map((ele: any, idx: any) => (
                                <MenuItemRow
                                    key={idx}
                                    idx={idx}
                                    data={ele}
                                    onDelete={(id) => deleteMenuItem(id)}
                                    onEdit={(id) => navigate(`${ROUTE_PATHS.MENUITEMS}/${id}`)}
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

export default MenuItemPage;
