import { Box, Popover } from '@mui/material';
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { CustomSearchInput } from '../base-search-input';
import { triggerStyle, dropdownBoxStyles } from './dropdown-configs';

export type OptionType = {
    id: number;
    name: string;
    slug?: string;
    [key: string]: any;
};

interface SearchListDropdownProps {
    options: OptionType[];
    placeholder: string;
    width?: number | string;
    value?: number | null | string;
    onChange?: (val: any) => void;
}

const SearchListDropdown: React.FC<SearchListDropdownProps> = ({
    options,
    placeholder,
    width = 87,
    value: propValue = null,
    onChange,
}) => {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [searchText, setSearchText] = useState('');
    const [internalValue, setInternalValue] = useState<OptionType | null>(null);

    const open = Boolean(anchorEl);

    // Sync internalValue với propValue
    useEffect(() => {
        if (propValue != null) {
            const matched = options.find((o) => o.id === propValue) || null;
            setInternalValue(matched);
        } else {
            setInternalValue(null);
        }
    }, [propValue, options]);

    const handleSelect = (item: OptionType) => {
        setInternalValue(item);
        setAnchorEl(null);
        onChange?.(item.id);
    };

    const handleClear = () => {
        setInternalValue(null);
        onChange?.(null);
    };

    const filteredOptions = options.filter(
        (ele) => ele.name && ele.name.toLowerCase().includes(searchText.toLowerCase()),
    );

    return (
        <>
            <Box
                minWidth={width}
                onClick={(e) => setAnchorEl(e.currentTarget)}
                sx={triggerStyle}
                className="flex items-center justify-between px-2"
            >
                {internalValue ? (
                    <span className="flex items-center justify-center h-4 capitalize">{internalValue.name}</span>
                ) : (
                    <span className="capitalize">{placeholder}</span>
                )}

                <span className="w-4 aspect-square flex items-center justify-center">
                    <img
                        src="/icons/Chevron.svg"
                        alt=""
                        className={`${anchorEl ? 'rotate-180' : 'rotate-0'} w-2.5 aspect-square`}
                    />
                </span>

                {internalValue && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleClear();
                        }}
                        className="hover:cursor-pointer hover:opacity-80 w-4 aspect-square"
                    >
                        <X className="w-4 aspect-square text-text-black-medium/60" />
                    </button>
                )}
            </Box>

            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                slotProps={{
                    paper: {
                        sx: {
                            borderRadius: '16px',
                            padding: '8px',
                            width: 240,
                            maxHeight: 252,
                            bgcolor: 'var(--color-bg-white)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                        },
                    },
                }}
            >
                <div className="h-8">
                    <CustomSearchInput
                        fullWidth
                        size="small"
                        placeholder="Search"
                        onChange={(val) => setSearchText(String(val))}
                    />
                </div>

                <div className="flex flex-col gap-y-1 max-h-56 overflow-y-auto">
                    {filteredOptions.map((item) => (
                        <Box
                            key={item.id}
                            onClick={() => handleSelect(item)}
                            sx={{
                                ...dropdownBoxStyles,
                                backgroundColor: internalValue?.id === item.id ? 'var(--color-fill-tertiary)' : '',
                            }}
                        >
                            <span className="typo-body-medium">{item.name}</span>
                        </Box>
                    ))}
                </div>
            </Popover>
        </>
    );
};

export default SearchListDropdown;
