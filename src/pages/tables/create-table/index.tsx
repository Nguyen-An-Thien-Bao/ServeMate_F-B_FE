import { BaseTextField as Input } from '../../../components/ui-base/base-input';
import BaseButton from '../../../components/ui-base/base-button';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '../../../routes/route-path';
import { useAlert } from '../../../contexts/alert-context';
import { formatDateTime } from '../../../utils/timeConvert';
import { useGetTableById, usePostNewTable, useUpdateTable } from '../../../services/tables-service';
import CheckBox from '../../../components/ui-base/checkBox';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../redux/store';
import { usePageTitle } from '../../../hooks/use-page-title';

function CreateEditTable() {
    usePageTitle('Create Table');

    const navigate = useNavigate();
    const { id } = useParams();
    const { showError, showSuccess } = useAlert();
    const { mutate: createTable, isPending: isCreating } = usePostNewTable();
    const { mutate: updateTable, isPending: isUpdating } = useUpdateTable();

    const [tableName, settableName] = useState('');
    const [tableActive, setTableActive] = useState(false);

    const { data, isLoading, isError } = useGetTableById(id || '');
    const user = useSelector((state: RootState) => state.auth.user);

    // Set data khi edit
    useEffect(() => {
        if (data) {
            settableName(data.name || '');
            setTableActive(data.is_active ?? false);
        }
    }, [data]);

    const handleBackToManagement = () => {
        navigate(ROUTE_PATHS.TABLE);
    };

    if (isLoading) {
        return <div className="text-white p-4">Loading...</div>;
    }

    if (isError) {
        showError('Failed to load category');
        return null;
    }
    const handleSubmit = () => {
        if (!tableName.trim()) {
            showError('Category name is required');
            return;
        }

        const payload = {
            name: tableName,
            is_active: tableActive,
        };

        // EDIT
        if (id) {
            updateTable(
                { id, payload },
                {
                    onSuccess: () => {
                        showSuccess('Update successfully');
                        navigate(ROUTE_PATHS.TABLE);
                    },
                    onError: () => {
                        showError('Update failed');
                    },
                },
            );
        }
        // CREATE
        else {
            createTable(payload, {
                onSuccess: () => {
                    showSuccess('Create successfully');
                    navigate(ROUTE_PATHS.TABLE);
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
                        {/* Editable */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">
                                Table Name <span className="text-accent-red">*</span>
                            </p>
                            <Input
                                value={tableName || ''}
                                onChange={settableName}
                                variant="mixed"
                                fullWidth
                                placeholder="Input name"
                                className="py-2.5 rounded-xl!"
                            />
                        </div>

                        {/* Code */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">User Name</p>
                            <Input
                                value={data?.tenant_admin?.username || user?.username}
                                variant="mixed"
                                fullWidth
                                className="py-2.5 rounded-xl!"
                                disabled
                            />
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Username */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">Table Code</p>
                            <Input
                                value={data?.code || 'auto-generate: abcd-1234-efgh-5678-ijkl...'}
                                variant="mixed"
                                fullWidth
                                className="py-2.5 rounded-xl!"
                                disabled
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">User Email</p>
                            <Input
                                value={data?.tenant_admin?.email || user?.email}
                                variant="mixed"
                                fullWidth
                                className="py-2.5 rounded-xl!"
                                disabled
                            />
                        </div>
                    </div>

                    {/* Row 3 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Status */}
                        <div className="flex items-start">
                            <p className="mb-2 text-sm text-text-black-medium mr-3">Status</p>
                            <CheckBox checked={tableActive} onChange={setTableActive} />
                        </div>

                        {/* ID */}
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
                    </div>

                    {/* Row 4 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Created */}
                        <div></div>

                        {/* Updated */}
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

export default CreateEditTable;
