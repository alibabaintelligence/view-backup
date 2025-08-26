import SkeletonBlock from "@/components/SkeletonBlock/SkeletonBlock"

const CategoryViewSkeleton = () => {
    return (
        <div className="flex flex-col gap-[20px] mt-4 w-full h-full cursor-progress">
            <SkeletonBlock className="w-[100%] h-[40px] opacity-[50%] bg-slate-900" />
            <SkeletonBlock className="w-[100%] h-[40px] opacity-[50%] bg-slate-900" />
            <SkeletonBlock className="w-[100%] h-[40px] opacity-[50%] bg-slate-900" />
        </div>
    )
}

export default CategoryViewSkeleton
