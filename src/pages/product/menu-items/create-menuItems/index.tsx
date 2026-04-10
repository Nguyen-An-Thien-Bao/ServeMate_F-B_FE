import { BaseTextField as Input } from '../../../../components/ui-base/base-input';
import BaseButton from '../../../../components/ui-base/base-button';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '../../../../routes/route-path';
import { useAlert } from '../../../../contexts/alert-context';
import { formatDateTime } from '../../../../utils/timeConvert';
import { useGetMenuItemById, usePostNewMenuItem, useUpdateMenuItem } from '../../../../services/products-service';
import { useCategories } from '../../../../services/categories-service';
import SearchListDropdown from '../../../../components/ui-base/dropdown/search-list-dropdown';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../../redux/store';
import FileInput from '../../../../components/ui-base/file-input';
import { CustomDropdown } from '../../../../components/ui-base/dropdown/base-dropdown';
import { usePageTitle } from '../../../../hooks/use-page-title';

function CreateEditMenuItem() {
    usePageTitle('Create Menu Item');

    const navigate = useNavigate();
    const { id } = useParams();
    const { showError, showSuccess } = useAlert();
    const { mutate: createMenuItem, isPending: isCreating } = usePostNewMenuItem();
    const { mutate: updateMenuItem, isPending: isUpdating } = useUpdateMenuItem();
    const { data: categoryData, isLoading: categoryLoading } = useCategories(1);

    const { data, isLoading, isError } = useGetMenuItemById(id || '');

    // Form state
    const [menuItemName, setMenuItemName] = useState('');
    const [categoryId, setCategoryId] = useState<number | null>(null);
    const [price, setPrice] = useState('');
    const [size, setSize] = useState('');
    const [description, setDescription] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState('');
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    const options =
        categoryData?.results
            ?.filter((ele: any) => ele.belong_to.id.toString() == userId)
            .map((ele: any) => ({
                id: Number(ele.id),
                name: ele.name,
            })) || [];

    useEffect(() => {
        if (data) {
            console.log('Full Data Category:', data.category);
            setMenuItemName(data.name || '');

            const rawId = data.category?.id || data.category;
            setCategoryId(rawId ? Number(rawId) : null);

            setPrice(data.price?.toString() || '');
            setImageUrl(data.image_url || '');
            setSize(data.size || '');
            setDescription(data.description || '');
        }
    }, [data]);

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const objectUrl = URL.createObjectURL(file);
            setImageUrl(objectUrl);
        }
    };

    const handleDelete = () => {
        setImageFile(null);
        setImageUrl('');
    };

    const handleBackToManagement = () => {
        navigate(ROUTE_PATHS.MENUITEMS);
    };

    if (isLoading || categoryLoading) {
        return <div className="text-white p-4">Loading...</div>;
    }

    if (isError) {
        showError('Failed to load menu item');
        return null;
    }

    const handleSubmit = () => {
        if (!menuItemName.trim()) {
            showError('Name is required');
            return;
        }
        if (!categoryId) {
            showError('Category is required');
            return;
        }

        const formData = new FormData();
        formData.append('name', menuItemName);
        formData.append('category', String(categoryId));
        formData.append('price', price);
        formData.append('size', size);
        formData.append('description', description);

        // Nếu người dùng chọn file mới, gửi file đó đi
        if (imageFile) {
            formData.append('image', imageFile);
        }

        if (id) {
            updateMenuItem(
                { id, payload: formData },
                {
                    onSuccess: () => {
                        showSuccess('Update successfully');
                        navigate(ROUTE_PATHS.MENUITEMS);
                    },
                    onError: () => showError('Update failed'),
                },
            );
        } else {
            createMenuItem(formData, {
                onSuccess: () => {
                    showSuccess('Create successfully');
                    navigate(ROUTE_PATHS.MENUITEMS);
                },
                onError: () => showError('Create failed'),
            });
        }
    };

    return (
        <div className="w-full min-h-full flex flex-col gap-y-4">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-center gap-2">
                    <BaseButton onClick={handleBackToManagement} bsize="circle" className="bg-fill-black-primary!">
                        <img src="/icons/Arrow Left.png" alt="" />
                    </BaseButton>
                    <h3 className="typo-h3 text-fill-white">{id ? 'Edit Menu Item' : 'Create Menu Item'}</h3>
                </div>

                <div className="flex flex-wrap gap-3 lg:justify-end">
                    <BaseButton
                        onClick={handleBackToManagement}
                        startIcon={<img src="/icons/Close.svg" alt="" />}
                        bgcolor="secondary"
                        bsize="sm"
                        className="h-10 w-28 py-2.5! text-sm! font-semibold"
                    >
                        Cancel
                    </BaseButton>
                    <BaseButton
                        onClick={handleSubmit}
                        startIcon={<img src="/icons/Save.png" alt="" />}
                        bsize="sm"
                        className="h-10 w-28 py-2.5! text-sm! font-semibold"
                    >
                        {id ? 'Update' : 'Create'}
                    </BaseButton>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col gap-y-4">
                <div className="bg-bg-white p-6 rounded-3xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Name */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">
                                Name <span className="text-accent-red">*</span>
                            </p>
                            <Input
                                value={menuItemName}
                                onChange={setMenuItemName}
                                variant="mixed"
                                fullWidth
                                placeholder="Input Name"
                                className="py-2.5 rounded-xl!"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">
                                Category <span className="text-accent-red">*</span>
                            </p>
                            <SearchListDropdown
                                placeholder="Select category"
                                width={'100%'}
                                options={options || []}
                                value={categoryId}
                                onChange={(val) => setCategoryId(val)}
                            />
                        </div>

                        {/* Price */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">Price</p>
                            <Input
                                value={price}
                                onChange={setPrice}
                                variant="mixed"
                                fullWidth
                                placeholder="Input Price"
                                className="py-2.5 rounded-xl!"
                                type="number"
                            />
                        </div>

                        {/* Size */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">Size</p>
                            <CustomDropdown
                                value={size}
                                placeholder="Choose Size"
                                onChange={(e: any) => setSize(e.target.value)}
                                options={[
                                    {
                                        value: 'S',
                                        label: 'S',
                                    },
                                    {
                                        value: 'M',
                                        label: 'M',
                                    },
                                    {
                                        value: 'L',
                                        label: 'L',
                                    },
                                ]}
                            />
                        </div>

                        {/* Image URL */}
                        <div className="sm:col-span-2 md:col-span-1">
                            <p className="mb-2 text-sm text-text-black-medium">Image</p>
                            <div className="flex items-start gap-4 p-4 border border-dashed border-stroke-gray-tertiary rounded-xl">
                                <div className="w-24 h-24 rounded-lg bg-gray-100 overflow-hidden flex items-center justify-center border">
                                    {imageUrl ? (
                                        <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-xs text-gray-400">No image</span>
                                    )}
                                </div>

                                <div className="flex flex-col gap-y-2">
                                    <p className="text-xs text-text-black-light max-w-xs">
                                        Tip: Use high-quality .jpg or .png files less than 5MB.
                                    </p>
                                    <FileInput uploadFn={handleUpload} deleteFn={handleDelete} />
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">Description</p>
                            <Input
                                value={description}
                                onChange={setDescription}
                                variant="mixed"
                                fullWidth
                                placeholder="Input description"
                                className="py-2.5 rounded-xl!"
                            />
                        </div>
                    </div>

                    {/* Read-only info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">Created At</p>
                            <Input
                                value={formatDateTime(data?.created_at) || ''}
                                variant="mixed"
                                fullWidth
                                className="py-2.5 rounded-xl!"
                                disabled
                            />
                        </div>
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">Updated At</p>
                            <Input
                                value={formatDateTime(data?.updated_at) || ''}
                                variant="mixed"
                                fullWidth
                                className="py-2.5 rounded-xl!"
                                disabled
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CreateEditMenuItem;
