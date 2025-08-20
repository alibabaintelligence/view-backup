import { Fragment, useContext, useEffect, useRef } from "react"
import { useItems } from "./useItems"
import { MenuContext } from "../Menu.context"
import ItemsSkeleton from "./Items.skeleton"
import { ICategory } from "@/shared/interfaces/menu/menu.interfaces"
import Categories from "./Categories/Categories"

const Items = () => {
    const { getBusinessMenu } = useItems()

    const controller_getBusinessMenu = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getBusinessMenu.current) return
        controller_getBusinessMenu.current = true

        getBusinessMenu()

        // eslint-disable-next-line
    }, [])

    const { businessMenu, isLoadingBusinessMenu } = useContext(MenuContext)

    return (
        <div>
            {isLoadingBusinessMenu && <ItemsSkeleton />}
            {!isLoadingBusinessMenu && (
                <>
                    {businessMenu.map((value: ICategory, index: number) => {
                        ;<Fragment key={index}>
                            <Categories value={value} />
                        </Fragment>
                    })}
                </>
            )}
        </div>
    )
}

export default Items
