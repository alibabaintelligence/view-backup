import AgentsIcon from "@/components/Icons/robot"
import styles from "./Agents.module.css"
import MaxCancel from "./MaxCancel/MaxCancel"
import ActiveCancel from "./ActiveCancel/ActiveCancel"
import AgentSchedule from "./AgentSchedule/AgentSchedule"

const Agents = () => {
    return (
        <div className={styles.agents}>
            <h1 className="text-[1.8rem] mb-4 text-slate-200 flex gap-2 items-center w-full">
                <span className="flex items-center">
                    <AgentsIcon width="25" height="25" className="fill-slate-200" />
                </span>
                Agentes
            </h1>
            <div className="flex flex-col w-full gap-10">
                <MaxCancel />
                <ActiveCancel />
                <AgentSchedule />
            </div>
        </div>
    )
}

export default Agents
