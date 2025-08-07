import SkeletonBlock from "@/components/SkeletonBlock/SkeletonBlock"

const AsideSkeleton = () => {
    return (
        <div className="flex flex-col gap-[10px] h-full cursor-progress">
            <SkeletonBlock className="w-[100%] h-[50px] opacity-[50%] bg-slate-900" />
            <SkeletonBlock className="w-[100%] h-[50px] opacity-[50%] bg-slate-900" />
            <SkeletonBlock className="w-[100%] h-[50px] opacity-[50%] bg-slate-900" />
            <SkeletonBlock className="w-[100%] h-[50px] opacity-[50%] bg-slate-900" />
            <SkeletonBlock className="w-[100%] h-[50px] opacity-[50%] bg-slate-900" />
        </div>
    )
}
export default AsideSkeleton
