import { BaseTextField as Input } from '../../../../components/ui-base/base-input';
import BaseButton from '../../../../components/ui-base/base-button';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '../../../../routes/route-path';
import { useAlert } from '../../../../contexts/alert-context';
import { useGetCategoryById, useUpdateCategory, usePostNewCategory } from '../../../../services/categories-service';
import { formatDateTime } from '../../../../utils/timeConvert';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../../redux/store';
import { usePageTitle } from '../../../../hooks/use-page-title';

function CreateEditCategory() {
    usePageTitle('Create Category');

    const navigate = useNavigate();
    const { id } = useParams();
    const { showError, showSuccess } = useAlert();
    const { mutate: createCategory, isPending: isCreating } = usePostNewCategory();
    const { mutate: updateCategory, isPending: isUpdating } = useUpdateCategory();

    const [categoryName, setCategoryName] = useState('');

    const { data, isLoading, isError } = useGetCategoryById(id || '');
    const user = useSelector((state: RootState) => state.auth.user);

    // Set data khi edit
    useEffect(() => {
        if (data) {
            setCategoryName(data.name || '');
        }
    }, [data]);

    const handleBackToManagement = () => {
        navigate(ROUTE_PATHS.CATEGORY);
    };

    if (isLoading) {
        return <div className="text-white p-4">Loading...</div>;
    }

    if (isError) {
        showError('Failed to load category');
        return null;
    }
    const handleSubmit = () => {
        if (!categoryName.trim()) {
            showError('Category name is required');
            return;
        }

        const payload = {
            name: categoryName,
        };

        // EDIT
        if (id) {
            updateCategory(
                { id, payload },
                {
                    onSuccess: () => {
                        showSuccess('Update successfully');
                        navigate(ROUTE_PATHS.CATEGORY);
                    },
                    onError: () => {
                        showError('Update failed');
                    },
                },
            );
        }
        // CREATE
        else {
            createCategory(payload, {
                onSuccess: () => {
                    showSuccess('Create successfully');
                    navigate(ROUTE_PATHS.CATEGORY);
                },
                onError: () => {
                    showError('Create failed');
                },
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

                    <h3 className="typo-h3 text-fill-white">{id ? 'Edit Category' : 'Create Category'}</h3>
                </div>

                {/* Actions */}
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
                    {/* Row 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Category Name */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">
                                Category Name <span className="text-accent-red">*</span>
                            </p>
                            <Input
                                value={categoryName || ''}
                                onChange={setCategoryName}
                                variant="mixed"
                                fullWidth
                                placeholder="Input category name"
                                className="py-2.5 rounded-xl!"
                            />
                        </div>

                        {/* Username */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">User Name</p>
                            <Input
                                value={data?.belong_to?.username || user?.username}
                                variant="mixed"
                                fullWidth
                                className="py-2.5 rounded-xl!"
                                disabled
                            />
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Slug */}
                        <div className="flex flex-col gap-4">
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
                        {/* Right column */}
                        <div className="flex flex-col gap-4">
                            {/* Role */}
                            <div>
                                <p className="mb-2 text-sm text-text-black-medium">User Role</p>
                                <Input
                                    value={
                                        data?.belong_to?.role === 'tenantAdmin' || user?.role === 'tenantAdmin'
                                            ? 'Tenant Admin'
                                            : ''
                                    }
                                    variant="mixed"
                                    placeholder="User Role"
                                    fullWidth
                                    className="py-2.5 rounded-xl!"
                                    disabled
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <p className="mb-2 text-sm text-text-black-medium">User Email</p>
                                <Input
                                    value={data?.belong_to?.email || user?.email}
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
        </div>
    );
}

export default CreateEditCategory;
