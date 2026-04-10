import { BaseTextField as Input } from "../../../../components/ui-base/base-input";
import BaseButton from "../../../../components/ui-base/base-button";
import { useEffect, useState } from "react";
import CardSlot from "../../../../components/pages/model/card-slot/card-slot";
import CustomModal from "../../../../components/ui-base/modal";
import ModelCellModal from "../../../../components/ui-base/modal/model-cell-modal";
import { SlotTemperature, useGetModelById, usePostNewModel, useUpdateModel, type ModelSlotPayload } from "../../../../services/models-service";
import { useNavigate, useParams } from "react-router-dom";
import { ROUTE_PATHS } from "../../../../routes/route-path";
import { PRODUCT_TYPE_API_MAP, PRODUCT_TYPE_API_REVERSE_MAP, ProductType } from "../../../../constants/product-type";
import { useAlert } from "../../../../contexts/alert-context";

export interface SlotConfig {
  temperature?: "hot" | "cool" | "both";
  capacity?: string;
  state?: "enable" | "disable";
  productType?: ProductType;
}

function CreateEditMenuItem() {
  const navigate = useNavigate()
  const [draftRows, setDraftRows] = useState<number | "">("");
  const [draftCols, setDraftCols] = useState<number | "">("");
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [appliedRows, setAppliedRows] = useState(0);
  const [appliedCols, setAppliedCols] = useState(0);
  const [cells, setCells] = useState(0);
  const [selectedSlots, setSelectedSlots] = useState<number[]>([]);
  const [slotConfigs, setSlotConfigs] = useState<Record<string, SlotConfig>>({});
  const [openBatchModal, setOpenBatchModal] = useState(false);
  const [modelName, setModelName] = useState("");
  const [modelCode, setModelCode] = useState("");
  const [description, setDescription] = useState("");
  const {mutate: postModel} = usePostNewModel()
  const {mutate: updateModel} = useUpdateModel()
  const param = useParams();
  const {showSuccess, showError} = useAlert();
  
  // const { data, isLoading } = useGetModelById(param?.id || "");

  const handleBackToManagement = () => {
    navigate(ROUTE_PATHS.ORDERITEM);
  };
  

  const handleNumberChange = (setter: React.Dispatch<React.SetStateAction<number | "">>) =>
    (value: string) => {
      if (/^\d*$/.test(value)) {
        setter(value === "" ? "" : Number(value));
      }
  };

  const handleGenerate = () => {
    if (draftRows === "" || draftCols === "") {
      alert("Row và Column không được bỏ trống");
      return;
    }

    if (draftRows <= 0 || draftCols <= 0) {
      alert("Row và Column phải lớn hơn 0");
      return;
    }

    setAppliedRows(draftRows);
    setAppliedCols(draftCols);
    setCells(draftRows * draftCols);
  };

  const mapModelSlotsToSlotConfigs = (
    modelSlots: any[],
    col: number
  ): Record<number, SlotConfig> => {
    const result: Record<number, SlotConfig> = {};

    modelSlots.forEach((slot) => {
      const slotId = slot.row_pos * col + slot.col_pos + 1;

      result[slotId] = {
        temperature:
          slot.temperature === 0
            ? "cool"
            : slot.temperature === 1
            ? "hot"
            : "both",
        capacity: slot.capacity,
        state: slot.is_active ? "enable" : "disable",
        productType: PRODUCT_TYPE_API_MAP[slot.product_type]
      };
    });

    return result;
  };

  const buildModelSlotsPayload = (
    slotConfigs: Record<number, SlotConfig>,
    row: number,
    col: number
  ): ModelSlotPayload[] => {
    const slots: ModelSlotPayload[] = [];

    for (let r = 0; r < row; r++) {
      for (let c = 0; c < col; c++) {
        const slotId = r * col + c + 1;
        const config = slotConfigs[slotId];

        let temperature: SlotTemperature = SlotTemperature.COOL;

        if (config?.temperature === "hot") {
          temperature = SlotTemperature.HOT;
        } else if (config?.temperature === "both") {
          temperature = SlotTemperature.BOTH;
        }

        slots.push({
          row_pos: r,
          col_pos: c,
          is_active: config?.state !== "disable",
          temperature,
          product_type: config?.productType ? PRODUCT_TYPE_API_REVERSE_MAP[config.productType] : "PET Bottle",
          capacity: config?.capacity ?? "1500",
        });
      }
    }

    return slots;
  };

//   const handleSave = (status: "draft" | "ready") => {
//     if (!modelName || !appliedRows || !appliedCols) {
//       alert("Missing required fields");
//       return;
//     }

//     const payload = {
//       code: modelCode,
//       name: modelName,
//       status,
//       description,
//       row: appliedRows,
//       col: appliedCols,
//       modelSlots: buildModelSlotsPayload(
//         slotConfigs,
//         appliedRows,
//         appliedCols
//       ),
//     };
//     if(data && param?.id){
//       console.log(">>>payload: ", payload)
//       updateModel({id: param?.id, payload: payload}, {
//         onSuccess: () => {
//           showSuccess("Save model successfully");
//           handleBackToManagement()
//         },
//         onError: (error) => {
//           showError(`${error}`);
//         },
//       });
//     }else{
//       postModel(payload, {
//         onSuccess: () => {
//           showSuccess("Save model successfully");
//           handleBackToManagement()
//         },
//         onError: (error) => {
//           showError(`${error}`);
//         },
//       });
//     }
//   };


//   useEffect(() => {
//       if (!data) return;
//       const modelData = data;
//       setModelName(modelData.name);
//       setModelCode(modelData.code);
//       setDescription(modelData.description ?? "");

//       setDraftRows(modelData.row);
//       setDraftCols(modelData.col);

//       setAppliedRows(modelData.row);
//       setAppliedCols(modelData.col);
//       setCells(modelData.row * modelData.col);

//       const configs = mapModelSlotsToSlotConfigs(
//         modelData.modelSlots,
//         modelData.col
//       );
//       setSlotConfigs(configs)
//   }, [data])

//   useEffect(() => {
//   return () => {
//     setSelectedSlots([]);
//     setSlotConfigs({});
//     setSelectedSlot(null);
//   };
// }, [param]);

    return (
      <div className="w-full min-h-full flex flex-col gap-y-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-2">
            <BaseButton
              onClick={handleBackToManagement}
              bsize="circle"
              className="bg-fill-black-primary!"
            >
              <img src="/icons/Arrow Left.png" alt="" />
            </BaseButton>
            <h3 className="typo-h3 text-fill-white">Create Model</h3>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <BaseButton onClick={handleBackToManagement} startIcon={<img src="/icons/Close.svg" alt=""/>} bgcolor="secondary" bsize="sm" className="h-10 w-28 py-2.5! text-sm! font-semibold">
              Cancel
            </BaseButton>
            {/* <BaseButton onClick={() => handleSave("draft")} startIcon={<img src="/icons/Save.png" alt=""/>} bsize="sm" className="h-10 w-39.5 text-center py-2.5! font-semibold text-sm!">
              Save As Draft
            </BaseButton>
            <BaseButton onClick={() => handleSave("ready")} startIcon={<img src="/icons/Save.png" alt=""/>} bsize="sm" className="h-10 w-41.5 py-2.5! font-semibold text-sm!">
              Save As Ready
            </BaseButton> */}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-y-4">
          {/* Form */}
          <div className="bg-bg-white p-6 rounded-3xl">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <p className="mb-2 text-sm text-text-black-medium">
                  Model Name <span className="text-accent-red">*</span>
                </p>
                <Input value={modelName} onChange={setModelName} variant="mixed" fullWidth placeholder="Input name" className={"py-2.5 rounded-xl!"} />
              </div>

              <div>
                <p className="mb-2 text-sm text-text-black-medium">
                  Model Code <span className="text-accent-red">*</span>
                </p>
                <Input value={modelCode} onChange={setModelCode} variant="mixed" fullWidth placeholder="Automatically" className={"py-2.5 rounded-xl!"} />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Description */}
              <div className="flex flex-col">
                <p className="mb-2 text-sm text-text-black-medium">Description</p>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Input description"
                  className="bg-fill-primary resize-none flex-1 outline 
                  outline-stroke-gray-quaternary py-2.5 px-3 text-sm rounded-xl
                  hover:outline-stroke-brand-primary focus:outline-stroke-brand-primary transition"
                />
              </div>

              {/* Right column */}
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2 text-sm text-text-black-medium">Manufacturer</p>
                  <Input variant="mixed" fullWidth placeholder="Input name" className={"py-2.5 rounded-xl!"} />
                </div>

                <div>
                  <p className="mb-2 text-sm text-text-black-medium">Year of Manufacture</p>
                  <Input variant="mixed" fullWidth placeholder="Input year" className={"py-2.5 rounded-xl!"} />
                </div>
              </div>
            </div>
          </div>

          {/* Model Layout */}
          <div className="bg-bg-white flex-1 flex flex-col rounded-3xl">
            <div className="p-6 flex justify-between flex-wrap gap-6 items-center border-b border-stroke-gray-quaternary text-sm">
              <div className="h-full flex items-center">
                <p className="text-text-black-medium typo-body-medium mr-6">Model</p>

                <div className="flex items-center gap-2">
                    <Input value={String(draftCols)} onChange={handleNumberChange(setDraftCols)} startIcon={<img src="/icons/Column.png" alt=""/>} variant="mixed" placeholder="Column" className="w-35"/>
                  x 
                    <Input value={String(draftRows)} onChange={handleNumberChange(setDraftRows)} startIcon={<img src="/icons/Row.png" alt=""/>} variant="mixed" placeholder="Row" className="w-35"/>
              
                </div>
                  <BaseButton bsize={"sm"} className="h-full w-18.5 ml-2!" onClick={handleGenerate}>Apply</BaseButton>
              </div>

              {selectedSlots.length > 0 && (
                  <BaseButton
                    bsize="sm"
                    className="w-26.5 typo-body-medium tracking-none font-semibold! truncate"
                    onClick={() => setOpenBatchModal(true)}
                  >
                    Set up cell
                  </BaseButton>
              )}
            </div>
            <div className="h-full flex-1">
                {cells > 0 && (
                    <div
                      className="py-4 px-6 grid gap-3 justify-center justify-items-center overflow-auto"
                      style={{
                        gridTemplateColumns: `repeat(${appliedCols}, 194px)`,
                        gridAutoRows: `100px`,
                      }}
                    >
                      {Array.from({ length: cells }).map((_, index) => (
                        <div
                          key={index}
                          className="w-full cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedSlot(index + 1)
                          }}
                        >
                          <CardSlot 
                            slotId={index + 1}
                            checked={selectedSlots.includes(index + 1)}
                            onCheck={(checked) => {
                              setSelectedSlots((prev) =>
                                checked
                                  ? [...prev, index + 1]
                                  : prev.filter((id) => id !== index + 1)
                              );
                            }}
                            temperature={slotConfigs[index + 1]?.temperature}
                            productType={slotConfigs[index + 1]?.productType}
                            capacity={slotConfigs[index + 1]?.capacity}
                            disable={slotConfigs[index + 1]?.state === "disable"} />
                        </div>
                      ))}
                    </div>
                  )}      
            </div>
            <CustomModal
              className="max-w-[720px]"
              footer
              modalName={`Cell Infomation`}
              open={selectedSlot !== null}
              onClose={() => setSelectedSlot(null)}
              onCancel={() => setSelectedSlot(null)}
              onSave={() => setSelectedSlot(null)}
            >
              {selectedSlot && (
                <ModelCellModal
                  slotId={selectedSlot}
                  value={slotConfigs[selectedSlot]}
                  onChange={(newConfig) =>
                    setSlotConfigs((prev) => ({
                      ...prev,
                      [selectedSlot]: {
                        ...prev[selectedSlot],
                        ...newConfig,
                      },
                    }))
                  }
                />
              )}
            </CustomModal>

            <CustomModal
              className="max-w-[720px]"
              footer
              modalName={`Cell Infomation`}
              open={openBatchModal}
              onClose={() => setOpenBatchModal(false)}
              onCancel={() => {
                setSelectedSlot(null)
                setSelectedSlots([])
                setOpenBatchModal(false)
              }}
              onSave={() => {
                setSelectedSlot(null)
                setSelectedSlots([])
                setOpenBatchModal(false)
              }}
            >
              <ModelCellModal
                slotId={selectedSlots}
                value={{}}
                onChange={(newConfig) => {
                  setSlotConfigs((prev) => {
                    const updated = { ...prev };

                    selectedSlots.forEach((slotId) => {
                      updated[slotId] = {
                        ...updated[slotId],
                        ...newConfig,
                      };
                    });

                    return updated;
                  });
                }}
              />
            </CustomModal>
          </div>
        </div>
      </div>
  );
}



export default CreateEditMenuItem;
