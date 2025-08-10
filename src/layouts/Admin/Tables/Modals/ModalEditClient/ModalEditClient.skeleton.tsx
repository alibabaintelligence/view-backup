import SkeletonBlock from "@/components/SkeletonBlock/SkeletonBlock"

const ModalEditClientSkeleton = () => {
    return (
        <div className="flex flex-col gap-[10px] h-full cursor-progress">
            <SkeletonBlock className="w-[100%] h-[50px] opacity-[50%] bg-slate-800" />
            <div className="flex justify-between gap-2 items-center">
                <SkeletonBlock className="w-[50%] h-[50px] opacity-[50%] bg-slate-800" />
                <SkeletonBlock className="w-[50%] h-[50px] opacity-[50%] bg-slate-800" />
            </div>
            <SkeletonBlock className="w-[50%] h-[50px] opacity-[50%] bg-slate-800" />
            <SkeletonBlock className="w-[80%] h-[50px] opacity-[50%] bg-slate-800" />
        </div>
    )
}
export default ModalEditClientSkeleton
