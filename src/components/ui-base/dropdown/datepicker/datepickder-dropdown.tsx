import * as React from "react";
import dayjs, { Dayjs } from "dayjs";
import { Button, Popover } from "@mui/material";
import { DateCalendar, LocalizationProvider, MonthCalendar } from "@mui/x-date-pickers";
import { ChevronLeft, ChevronRight, ChevronDown, X, MoveRight  } from "lucide-react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

interface Props {
  value: any;
  minDate?: Dayjs;
  onChange: (v: Dayjs) => void;
  onApply: () => void;
}

function TimeInput({
  value,
  min,
  max,
  onChange
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number | string) => void;
}) {
  return (
    <div className="flex max-w-18 max-h-10 h-full items-center border rounded-xl px-3 py-2.5 bg-fill-primary border-stroke-gray-quaternary">
      <input
        type="number"
        value={value}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (v >= min && v <= max) onChange(v);
        }}
        className="w-full text-left text-sm bg-transparent outline-none hover:cursor-pointer"
      />
    </div>
  );
}

export function DateTimePickerPanel({
  value,
  minDate,
  onChange,
  onApply
}: Props) {
  const safeValue = value ?? dayjs();

  const [view, setView] = React.useState<"date" | "month">("date");

  /* ================= HEADER ================= */

  const handlePrev = () => {
    onChange(safeValue.subtract(1, "month"));
  };

  const handleNext = () => {
    onChange(safeValue.add(1, "month"));
  };

  return (
    <div className="max-w-79 w-full bg-white shadow-lg">
      {/* HEADER */}
      <div className="flex h-18 items-center justify-between px-3 py-2">
            <button
            onClick={() => setView("month")}
            className="flex items-center gap-1 text-sm font-semibold cursor-pointer"
            >
            {safeValue.format("MMMM, YYYY")}
            <ChevronDown size={16}/>
            </button>
            <div className="flex gap-x-4">
                <button className="h-8 w-8 cursor-pointer flex items-center justify-center bg-fill-primary rounded-full text-text-black-high" onClick={handlePrev}>
                    <ChevronLeft size={18} />
                </button>


                <button className="h-8 w-8 cursor-pointer flex items-center justify-center bg-fill-primary rounded-full text-text-black-high" onClick={handleNext}>
                    <ChevronRight size={18} />
                </button>
            </div>
      </div>

      <div className="border-t border-stroke-gray-quaternary">
        {view === "date" ? (
            <>
                <DateCalendar
                    value={safeValue}
                    minDate={minDate}
                    onChange={(d) => d && onChange(d)}
                    showDaysOutsideCurrentMonth
                    slots={{ calendarHeader: () => null}}
                    slotProps={{
                        day:{
                            sx:{
                                "&.Mui-selected": {
                                    backgroundColor: "var(--color-main-1) !important",
                                    color: "var(--color-text-black-high)"
                                },
                                "&.MuiPickersDay-dayOutsideMonth": {
                                    color: "var(--color-text-black-low)",
                                },
                            }
                        }
                    }}
                    sx={{
                        p: "12px 16px 0",
                        height: 306,
                        width: 316,

                        /* tất cả wrapper animation */
                        "& .MuiPickersFadeTransitionGroup-root, \
                            & .MuiPickersSlideTransition-root, \
                            & .MuiPickersFadeTransitionGroup-root > div, \
                            & .MuiPickersFadeTransitionGroup-root > div > div": {
                            height: "100%",
                        },

                        "& .MuiDayCalendar-weekContainer": {
                            height: 42,
                            py: "3px",
                        },

                        "& .MuiDayCalendar-weekDayLabel": {
                            height: 30,
                            fontWeight: 600,
                            color: "var(--color-text-black-medium)",
                        },
                        }}
                />
                <div className="flex items-center justify-between p-4 h-18 border-t border-stroke-gray-quaternary">
                    <div className="flex items-center w-[193px]">
                        <TimeInput
                            value={safeValue.hour() < 10 ? `0${safeValue.hour()}` : safeValue.hour()}
                            min={0}
                            max={23}
                            onChange={(h) =>
                                onChange(safeValue.hour(h))
                            }
                        />
                        <span className="mx-1">:</span>
                        <TimeInput
                            value={safeValue.minute() < 10 ? `0${safeValue.minute()}` : safeValue.minute()}
                            min={0}
                            max={59}
                            onChange={(m) =>
                                onChange(safeValue.minute(m))
                            }
                        />
                    </div>

                    <span className="w-px h-full bg-stroke-gray-quaternary mx-2"></span>

                    <Button
                        onClick={onApply}
                        className="typo-body-medium"
                        sx={{
                            backgroundColor: "var(--color-main-1)",
                            color: "var(--color-text-black-medium)",
                            borderRadius: "999px",
                            padding: "10px 16px",
                            textTransform: "none",
                            height: 40,
                            width: 72,
                            fontWeight: 600
                        }}
                    >
                        Apply
                    </Button>
                </div>
            </>
        ) : (
            <>
                <MonthCalendar
                    value={safeValue}
                    sx={{
                        display: "grid",
                        alignItems: "center",
                        justifyItems: "center",                     // 👈 QUAN TRỌNG
                        gridTemplateColumns: "repeat(4, 1fr)", // 4 cột
                        gridTemplateRows: "repeat(3, 1fr)",    // 3 hàng
                        gap: "8px",
                        padding: "12px 16px",
                        "& .MuiMonthCalendar-button":{
                          fontSize: 14,
                          width: "46px",
                          height: "36px",
                        },
                        "& .Mui-selected":{
                            backgroundColor: "var(--color-main-1) !important",
                            color: "var(--color-text-black-medium) !important"
                        },
                        height: 282,
                        width: 316,
                    }}
                    onChange={(m) => {
                    if (!m) return;

                    const next = safeValue
                        .year(m.year())
                        .month(m.month());

                    onChange(next);
                    ;
                    }}
                />
                <div className="flex justify-end px-4 py-3 border-t border-stroke-gray-quaternary">
                    <Button
                        onClick={() => setView("date")}
                        className="typo-body-medium"
                        sx={{
                            backgroundColor: "var(--color-main-1)",
                            color: "var(--color-text-black-medium)",
                            borderRadius: "999px",
                            padding: "10px 16px",
                            textTransform: "none",
                            height: 40,
                            width: 72,
                            fontWeight: 600
                        }}
                    >
                        Apply
                    </Button>
                </div>
            </>
        )}
      </div>
    </div>
  );
}

export default function DateRangeDropdown() {
  const [anchorFrom, setAnchorFrom] = React.useState<HTMLElement | null>(null);
  const [anchorTo, setAnchorTo] = React.useState<HTMLElement | null>(null);

  const [fromDate, setFromDate] = React.useState<Dayjs | null>(null);
  const [toDate, setToDate] = React.useState<Dayjs | null>(null);

  const handleOpenFrom = (e: React.MouseEvent<HTMLElement>) => {
  if (!fromDate) {
    const now = dayjs();
    setFromDate(now);

    if (toDate && now.isAfter(toDate)) {
      setToDate(now);
    }
  }
  setAnchorFrom(e.currentTarget);
};

const handleOpenTo = (e: React.MouseEvent<HTMLElement>) => {
  if (!toDate) {
    const now = dayjs();
    setToDate(now);
  }
  setAnchorTo(e.currentTarget);
};

  return (
    <>
      <div className="max-w-97 typo-body-small hover:border-main-1 bg-fill-primary border-stroke-gray-quaternary flex h-8 items-center justify-between gap-2 rounded-md border px-3 py-2">
        <span className="text-text-black-high/80">Datetime</span>

        <button className="cursor-pointer hover:opacity-85 font-semibold" onClick={handleOpenFrom}>
          {fromDate
            ? fromDate.format("HH:mm, DD-MMM-YYYY")
            : "--------"}
        </button>

        <MoveRight className="mt-1 text-text-black-high/60"/>

        <button className="cursor-pointer hover:opacity-85 font-semibold" onClick={handleOpenTo}>
          {toDate
            ? toDate.format("HH:mm, DD-MMM-YYYY")
            : "--------"}
        </button>

        <button
          onClick={() => {
            setFromDate(null);
            setToDate(null);
          }}
        >
          <X size={16} className="cursor-pointer text-text-black-high/60"/>
        </button>
      </div>

      {/* FROM */}
      <Popover
        open={Boolean(anchorFrom)}
        anchorEl={anchorFrom}
        anchorOrigin={{ vertical: 25, horizontal: 'left', }}
        slotProps={{
          paper: {
            sx: {
              borderRadius: "16px",
            },
          },
        }}
        onClose={() => setAnchorFrom(null)}
      >
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateTimePickerPanel
            value={fromDate}
            onChange={(v) => {
              setFromDate(v);
              if (toDate && v.isAfter(toDate)) {
                setToDate(v);
              }
            }}
            onApply={() => setAnchorFrom(null)}
          />
        </LocalizationProvider>
      </Popover>

      {/* TO */}
      <Popover
        open={Boolean(anchorTo)}
        anchorEl={anchorTo}
        anchorOrigin={{ vertical: 25, horizontal: 'left', }}
        slotProps={{
          paper: {
            sx: {
              borderRadius: "16px",
            },
          },
        }}
        onClose={() => setAnchorTo(null)}
      >
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateTimePickerPanel
            value={toDate}
            minDate={fromDate ?? undefined}
            onChange={(v) => setToDate(v)}
            onApply={() => setAnchorTo(null)}
          />
        </LocalizationProvider>
      </Popover>
    </>
  );
}
