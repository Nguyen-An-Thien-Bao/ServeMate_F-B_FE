import { BaseTextField as Input } from '../../../components/ui-base/base-input';
import BaseButton from '../../../components/ui-base/base-button';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '../../../routes/route-path';
import { useAlert } from '../../../contexts/alert-context';
import { formatDateTime } from '../../../utils/timeConvert';
import { usePostNewUser, useUpdateUser, useGetUserById, useGetUserList } from '../../../services/users-service';
import { CustomDropdown } from '../../../components/ui-base/dropdown/base-dropdown';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../redux/store';
import { usePageTitle } from '../../../hooks/use-page-title';

function CreateEditUser() {
    usePageTitle('Create User');

    const navigate = useNavigate();
    const { id } = useParams();
    const { showError, showSuccess } = useAlert();

    const { mutate: createUser, isPending: isCreating } = usePostNewUser();
    const { mutate: updateUser, isPending: isUpdating } = useUpdateUser();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('');
    const [password, setPassword] = useState('');

    const { data, isLoading, isError } = useGetUserById(id ?? '');
    const { data: userData, isLoading: userDataLoading, isError: userDataError } = useGetUserList(1);
    const [tenantId, setTenantId] = useState<number>();

    const user = useSelector((state: RootState) => state.auth.user);
    const currentUserId = Number(user?.userId);
    const userOptions =
        userData?.results
            ?.filter((ele: any) => ele.id !== currentUserId && ele.role === 'tenantAdmin')
            .map((ele: any) => ({
                value: ele.id,
                label: ele.username,
            })) || [];

    const roleOptions =
        user?.userId === '1'
            ? [
                  {
                      value: 'chef',
                      label: 'Chef',
                  },
                  {
                      value: 'waiter',
                      label: 'Waiter',
                  },
                  {
                      value: 'tenantAdmin',
                      label: 'Tenant Admin',
                  },
              ]
            : [
                  {
                      value: 'chef',
                      label: 'Chef',
                  },
                  {
                      value: 'waiter',
                      label: 'Waiter',
                  },
              ];
    useEffect(() => {
        if (data && id) {
            setUsername(data.username || '');
            setEmail(data.email || '');
            setRole(data.role || '');
            setPassword(data.password || '');
        }
    }, [data, id]);

    useEffect(() => {
        if (role === 'tenantAdmin') {
            setTenantId(undefined);
        }
    }, [role]);

    const handleBackToManagement = () => {
        navigate(ROUTE_PATHS.USER);
    };

    if (isLoading && id) {
        return <div className="text-white p-4">Loading...</div>;
    }

    if (isError) {
        showError('Failed to load user');
        return null;
    }

    const handleSubmit = () => {
        if (!username.trim() || !email.trim() || !role.trim()) {
            showError('All fields are required');
            return;
        }

        const payload: any = {
            username,
            email,
            role,
        };

        if ((role === 'chef' || role === 'waiter') && !tenantId) {
            showError('Please select Tenant');
            return;
        }

        if (role !== 'tenantAdmin' && tenantId) {
            payload.created_by = tenantId;
        }

        if (!id || password) {
            payload.password = password;
        }

        // UPDATE
        if (id) {
            updateUser(
                { id, payload },
                {
                    onSuccess: () => {
                        showSuccess('Update successfully');
                        navigate(ROUTE_PATHS.USER);
                    },
                    onError: () => {
                        showError('Update failed');
                    },
                },
            );
        }
        // CREATE
        else {
            if (!password) {
                showError('Password is required');
                return;
            }

            createUser(payload, {
                onSuccess: () => {
                    showSuccess('Create successfully');
                    navigate(ROUTE_PATHS.USER);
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

                    <h3 className="typo-h3 text-fill-white">{id ? 'Edit User' : 'Create User'}</h3>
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
                                User Name <span className="text-accent-red">*</span>
                            </p>
                            <Input
                                value={username || ''}
                                onChange={setUsername}
                                variant="mixed"
                                fullWidth
                                placeholder="Input name"
                                className="py-2.5 rounded-xl!"
                            />
                        </div>

                        {/* Code */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">Password</p>
                            <Input
                                placeholder="Input password"
                                value={password || ''}
                                onChange={setPassword}
                                variant="mixed"
                                fullWidth
                                className="py-2.5 rounded-xl!"
                            />
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Username */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">Role Code</p>
                            <CustomDropdown
                                value={role}
                                placeholder="Choose Role"
                                onChange={(e) => setRole(e.target.value)}
                                options={roleOptions}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">User Email</p>
                            <Input
                                value={email || ''}
                                placeholder="Input email"
                                onChange={setEmail}
                                variant="mixed"
                                fullWidth
                                className="py-2.5 rounded-xl!"
                            />
                        </div>
                    </div>

                    {/* Row 3 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Status */}
                        {user?.userId === '1' && role !== 'tenantAdmin' ? (
                            <div>
                                <p className="mb-2 text-sm text-text-black-medium">Choose Tenant</p>
                                <CustomDropdown
                                    value={tenantId}
                                    placeholder="Choose Role"
                                    onChange={(e) => {
                                        setTenantId(Number(e.target.value));
                                    }}
                                    options={userOptions}
                                />
                            </div>
                        ) : (
                            <div>
                                <p className="mb-2 text-sm text-text-black-medium">Tenant Name</p>
                                <Input
                                    value={data?.created_by?.username || user?.username}
                                    variant="mixed"
                                    fullWidth
                                    className="py-2.5 rounded-xl!"
                                    disabled
                                />
                            </div>
                        )}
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
                        <div>
                            <p className="mb-2 text-sm text-text-black-medium">Tenant Email</p>
                            <Input
                                value={data?.created_by?.email || user?.email}
                                variant="mixed"
                                fullWidth
                                className="py-2.5 rounded-xl!"
                                disabled
                            />
                        </div>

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

export default CreateEditUser;
