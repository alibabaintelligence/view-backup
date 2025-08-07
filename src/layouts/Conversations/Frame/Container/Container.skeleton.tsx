import SkeletonBlock from "@/components/SkeletonBlock/SkeletonBlock"

const ContainerSkeleton = () => {
    return (
        <div className="flex flex-col gap-[30px] h-full cursor-progress">
            <SkeletonBlock className="w-[400px] h-[100px] opacity-[50%] rounded-t-[6px] rounded-br-[6px] rounded-bl-[0px] bg-slate-900" />
            <SkeletonBlock className="ml-auto w-[400px] h-[100px] opacity-[50%] rounded-t-[6px] rounded-bl-[6px] rounded-br-[0px] bg-slate-900" />
            <SkeletonBlock className="ml-auto w-[300px] h-[70px] opacity-[50%] rounded-t-[6px] rounded-bl-[6px] rounded-br-[0px] bg-slate-900" />
            <SkeletonBlock className="w-[500px] h-[100px] opacity-[50%] rounded-t-[6px] rounded-br-[6px] rounded-bl-[0px] bg-slate-900" />
            <SkeletonBlock className="w-[380px] h-[75px] opacity-[50%] rounded-t-[6px] rounded-br-[6px] rounded-bl-[0px] bg-slate-900" />
        </div>
    )
}
export default ContainerSkeleton
