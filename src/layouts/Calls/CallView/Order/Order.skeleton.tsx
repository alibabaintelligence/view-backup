import SkeletonBlock from "@/components/SkeletonBlock/SkeletonBlock"

const OrderSkeleton = () => {
    return (
        <div className="flex p-[20px] flex-col gap-[30px] h-full cursor-progress">
            <SkeletonBlock className="w-[100%] h-[100px] opacity-[50%] rounded-t-[6px] rounded-br-[6px] rounded-bl-[0px] bg-slate-900" />
            <SkeletonBlock className="w-[100%] h-[75px] opacity-[50%] rounded-t-[6px] rounded-br-[6px] rounded-bl-[0px] bg-slate-900" />
            <SkeletonBlock className="w-[100%] h-[50px] opacity-[50%] rounded-t-[6px] rounded-br-[6px] rounded-bl-[0px] bg-slate-900" />
        </div>
    )
}
export default OrderSkeleton
