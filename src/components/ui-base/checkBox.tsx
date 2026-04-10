import React, { type Dispatch, type SetStateAction } from "react"

interface CheckBoxProps {
    onChange: Dispatch<SetStateAction<boolean>> | any,
    checked: boolean,
    disable?: boolean
}

const CheckBox : React.FC<CheckBoxProps> = ({onChange, checked, disable = false}) => {

  return (
    <label className={`flex items-center ${disable ? "select-none" : "cursor-pointer"}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => {
                        e.stopPropagation()
                        if(disable){
                            return;
                        }
                        onChange(e.target.checked)
                    }} 
        className="hidden"
      />

      <div
        className={`
          w-4.5 aspect-square group
          border-2 rounded-xs transition
          flex items-center justify-center

          ${checked && !disable ? "bg-main-1 border-main-1" :
             "bg-fill-primary border-stroke-gray-tertiary hover:bg-fill-secondary hover:border-stroke-gray-primary"}

          ${disable && "**:bg-gray-4 border-stroke-gray-quaternary hover:border-stroke-gray-tertiary"}

        `}
      >
        {
          disable || <>
            <span
              className={`
                text-white text-xs
                ${checked ? "block group-hover:hidden" : "hidden"}
              `}
            >
              <img src="/icons/Checked.svg" alt=""/>
            </span>
            {
                checked && <span
              className={`
                text-white text-xs font-bold
                hidden group-hover:block
                ${checked ? "" : "hidden"}
              `}
            >
              <img src="/icons/Deselected.svg" alt=""/>
            </span>
            }
          </>
        }
      </div>
    </label>
  )
}

export default CheckBox