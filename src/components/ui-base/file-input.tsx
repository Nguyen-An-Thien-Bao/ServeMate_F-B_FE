import { Upload, Trash2 } from "lucide-react"

const FileInput : React.FC<{uploadFn: (e: React.ChangeEvent<HTMLInputElement>) => void, deleteFn : () =>  void} > = ({uploadFn, deleteFn}) => {
    return  <div className="flex items-center gap-x-4 h-5">
                <label className="relative cursor-pointer hover:opacity-80 flex items-center gap-x-1 typo-body-medium capitalize font-semibold text-main-1">
                    <input type="file" className="hidden" onChange={(e) => uploadFn(e)} />
                    <Upload className="w-5 h-5"/>
                    <span className="">upload</span>
                </label>

                <span className="w-px h-full bg-stroke-gray-quaternary"></span>

                <button onClick={deleteFn} className="cursor-pointer hover:opacity-80 flex items-center gap-x-1 typo-body-medium capitalize font-semibold text-accent-red">
                    <Trash2 className="w-5 h-5"/>
                    <span className="">Delete</span>
                </button>
            </div>
}

export default FileInput