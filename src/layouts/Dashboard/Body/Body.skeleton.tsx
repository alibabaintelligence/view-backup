import SkeletonBlock from "@/components/SkeletonBlock/SkeletonBlock"
import styles from "./Body.module.css"

const BodySkeleton = () => {
    return (
        <div
            className={`flex flex-col p-[20px] gap-[70px] cursor-progress w-full ${styles.body_skeleton}`}
        >
            <div className="flex gap-[30px]">
                <SkeletonBlock className="w-[300px] h-[200px] opacity-[50%] bg-slate-900" />
                <div className="flex flex-col justify-between">
                    <SkeletonBlock className="w-[650px] h-[55px] opacity-[50%] bg-slate-900" />
                    <SkeletonBlock className="w-[170px] h-[55px] opacity-[50%] bg-slate-900" />
                    <SkeletonBlock className="w-[120px] h-[35px] opacity-[50%] bg-slate-900" />
                </div>
            </div>
            <div className="flex gap-[30px]">
                <div className="flex flex-col justify-between gap-[20px]">
                    <SkeletonBlock className="w-[200px] h-[150px] opacity-[50%] bg-slate-900" />
                    <SkeletonBlock className="w-[200px] h-[55px] opacity-[50%] bg-slate-900" />
                </div>
                <div className="flex flex-col justify-between gap-[20px]">
                    <SkeletonBlock className="w-[200px] h-[150px] opacity-[50%] bg-slate-900" />
                    <SkeletonBlock className="w-[200px] h-[55px] opacity-[50%] bg-slate-900" />
                </div>
                <div className="flex flex-col justify-between gap-[20px]">
                    <SkeletonBlock className="w-[200px] h-[150px] opacity-[50%] bg-slate-900" />
                    <SkeletonBlock className="w-[200px] h-[55px] opacity-[50%] bg-slate-900" />
                </div>
            </div>
        </div>
    )
}
export default BodySkeleton
