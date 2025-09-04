import styles from "./Items.module.css"
import { Fragment, useContext, useEffect, useRef } from "react"
import CustomChooseConversationIcon from "@/components/Icons/custom/choose-conversation"
import { useItems } from "./useItems"
import { MenuContext } from "../Menu.context"
import ItemsSkeleton from "./Items.skeleton"
import { ICategory, ICategoryItemReduced } from "@/shared/interfaces/menu/menu.interfaces"
import Categories from "./Categories/Categories"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

const Items = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const { setBusinessMenu } = useContext(MenuContext)

    const { getBusinessMenu } = useItems()

    const controller_lastCurrentBusinessUid = useRef<string | null>(null)

    useEffect(() => {
        if (currentBusiness === null) return

        if (
            controller_lastCurrentBusinessUid.current !== null &&
            controller_lastCurrentBusinessUid.current === currentBusiness.uid
        ) {
            return
        }

        controller_lastCurrentBusinessUid.current = currentBusiness.uid

        getBusinessMenu()

        // eslint-disable-next-line
    }, [currentBusiness])

    const { businessMenu, isLoadingBusinessMenu } = useContext(MenuContext)

    const callbackUpdateActive = (uid: string, status: boolean) => {
        setBusinessMenu((prev) => {
            const pv: ICategory[] = []

            for (let i = 0; i < prev.length; i++) {
                let items: ICategoryItemReduced[] = []
                for (let j = 0; j < prev[i].items.length; j++) {
                    if (prev[i].items[j].uid !== uid) {
                        items.push(prev[i].items[j])
                        continue
                    }

                    items.push({
                        ...prev[i].items[j],
                        is_active: status,
                    })
                }

                pv.push({
                    ...prev[i],
                    items,
                })
            }

            return pv
        })
    }

    return (
        <div className="pt-4 pb-10 flex flex-col gap-[60px] pr-[20px]">
            {isLoadingBusinessMenu && <ItemsSkeleton />}
            {!isLoadingBusinessMenu && (
                <>
                    {businessMenu.length === 0 && (
                        <div
                            className={`w-full ${styles.wrapper_no_data} flex justify-center items-center flex-col gap-2`}
                        >
                            <CustomChooseConversationIcon />
                            <div>Aún no hay datos</div>
                        </div>
                    )}
                    {businessMenu.map((value: ICategory, index: number) => {
                        return (
                            <Fragment key={index}>
                                <Categories
                                    value={value}
                                    callbackUpdateActive={callbackUpdateActive}
                                />
                            </Fragment>
                        )
                    })}
                </>
            )}
        </div>
    )
}

export default Items
