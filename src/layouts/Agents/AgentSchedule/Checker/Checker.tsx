import CheckIcon from "@/components/Icons/check"

interface Props {
    toggle: () => void
    is_selected: boolean
}

const Checker = ({ toggle, is_selected }: Props) => {
    return (
        <button
            onClick={toggle}
            className={`w-[14.5px] h-[14.5px] ${is_selected ? "bg-blue-500 hover:bg-blue-700" : "bg-base-200-hover hover:bg-slate-600"} rounded-sm flex justify-center items-center`}
        >
            {is_selected && <CheckIcon className="w-[12px] h-[12px] fill-white" />}
        </button>
    )
}

export default Checker
