import {
    createContext,
    Dispatch,
    RefObject,
    SetStateAction,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react"
import Menu from "./Menu"
import { IOpenModalDeleteAnyParams, TMenuDeleteType, TMenuViews } from "./Menu.types"
import {
    ICategory,
    ICategoryItemComplete,
    ICategoryItemFamilyComplete,
    ICategoryItemReduced,
    ICategoryModifierComplete,
    ICategoryModifierItemComplete,
    ICategoryModifierReduced,
    ICategorySubItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"
import { createPortal } from "react-dom"
import NewCategoryModal from "./Modals/NewCategory/NewCategory"
import NewCategoryItemModal from "./Modals/NewCategoryItem/NewCategoryItem"
import { WrapperContext } from "../Wrapper/Wrapper.context"
import NewCategoryModifierModal from "./Modals/NewCategoryModifier/NewCategoryModifier"
import EditCategoryModal from "./Modals/EditCategory/EditCategory"
import NewModifierItemModal from "./Modals/NewModifierItem/NewModifierItem"
import NewExclusiveModifierModal from "./Modals/NewExclusiveModifier/NewExclusiveModifier"
import EditExclusiveModifierModal from "./Modals/EditExclusiveModifier/EditExclusiveModifier"
import DeleteAnyModal from "./Modals/DeleteAny/DeleteAny"
import EditModifierItemModal from "./Modals/EditModifierItem/EditModifierItem"
import EditExclusiveModifierItemModal from "./Modals/EditExclusiveModifierItem/EditExclusiveModifierItem"
import NewFamilyModal from "./Modals/NewFamily/NewFamily"
import EditFamilyModal from "./Modals/EditFamily/EditFamily"
import LinkSubItemModal from "./Modals/LinkSubItem/LinkSubItem"
import DoForcedMenuUpdateModal from "./Modals/DoForcedMenuUpdate/DoForcedMenuUpdate"

export const MenuContext = createContext<IMenuContext>({} as IMenuContext)

interface IMenuContext {
    currentView: TMenuViews
    setCurrentView: Dispatch<SetStateAction<TMenuViews>>
    businessMenu: ICategory[]
    setBusinessMenu: Dispatch<SetStateAction<ICategory[]>>
    isLoadingBusinessMenu: boolean
    setIsLoadingBusinessMenu: Dispatch<SetStateAction<boolean>>
    isNewCategoryModalOpen: boolean
    setIsNewCategoryModalOpen: Dispatch<SetStateAction<boolean>>
    isNewCategoryItemModalOpen: boolean
    setIsNewCategoryItemModalOpen: Dispatch<SetStateAction<boolean>>
    refNewCategoryItemTocategoryUid: RefObject<string | null>
    selectedCategory: ICategory | null
    setSelectedCategory: Dispatch<SetStateAction<ICategory | null>>
    selectedCategoryDataInfo: ICategory | null
    setSelectedCategoryDataInfo: Dispatch<SetStateAction<ICategory | null>>
    isNewCategoryModifierModalOpen: boolean
    setIsNewCategoryModifierModalOpen: Dispatch<SetStateAction<boolean>>
    isEditCategoryModalOpen: boolean
    setIsEditCategoryModalOpen: Dispatch<SetStateAction<boolean>>
    selectedCategoryItem: ICategoryItemReduced | null
    setSelectedCategoryItem: Dispatch<SetStateAction<ICategoryItemReduced | null>>
    selectedCategoryItemDataInfo: ICategoryItemComplete | null
    setSelectedCategoryItemDataInfo: Dispatch<SetStateAction<ICategoryItemComplete | null>>
    selectedCategoryModifier: ICategoryModifierReduced | null
    setSelectedCategoryModifier: Dispatch<SetStateAction<ICategoryModifierReduced | null>>
    selectedCategoryModifierDataInfo: ICategoryModifierComplete | null
    setSelectedCategoryModifierDataInfo: Dispatch<SetStateAction<ICategoryModifierComplete | null>>
    isNewCategoryModifierItemModalOpen: boolean
    setIsNewCategoryModifierItemModalOpen: Dispatch<SetStateAction<boolean>>
    isNewExclusiveModifierModalOpen: boolean
    setIsNewExclusiveModifierModalOpen: Dispatch<SetStateAction<boolean>>
    isEditExclusiveModifierModalOpen: boolean
    setIsEditExclusiveModifierModalOpen: Dispatch<SetStateAction<boolean>>
    refEditExclusiveModifier: RefObject<ICategoryModifierComplete | null>
    openModalDeleteAny: (p: IOpenModalDeleteAnyParams) => void
    clearModalDeleteAny: () => void
    isDeleteAnyModalOpen: boolean
    setIsDeleteAnyModalOpen: Dispatch<SetStateAction<boolean>>
    refDeleteType: RefObject<TMenuDeleteType | null>
    refDeleteUid: RefObject<string | null>
    refDeleteName: RefObject<string | null>
    isEditCategoryModifierItemModalOpen: boolean
    setIsEditCategoryModifierItemModalOpen: Dispatch<SetStateAction<boolean>>
    refEditCategoryModifierItem: RefObject<ICategoryModifierItemComplete | null>
    isEditExclusiveModifierItemModalOpen: boolean
    setisEditExclusiveModifierItemModalOpen: Dispatch<SetStateAction<boolean>>
    isNewFamilyModalOpen: boolean
    setIsNewFamilyModalOpen: Dispatch<SetStateAction<boolean>>
    refEditFamily: RefObject<ICategoryItemFamilyComplete | null>
    isEditFamilyModalOpen: boolean
    setIsEditFamilyModalOpen: Dispatch<SetStateAction<boolean>>
    isLinkItemToFamilyModalOpen: boolean
    setIsLinkItemToFamilyModalOpen: Dispatch<SetStateAction<boolean>>
    selectedSubItem: ICategorySubItemComplete | null
    setSelectedSubItem: Dispatch<SetStateAction<ICategorySubItemComplete | null>>
    selectedSubItemFamily: ICategoryItemFamilyComplete | null
    setSelectedSubItemFamily: Dispatch<SetStateAction<ICategoryItemFamilyComplete | null>>
    isDoForcedMenuUpdateModalOpen: boolean
    setIsDoForcedMenuUpdateModalOpen: Dispatch<SetStateAction<boolean>>
}

const MenuContextWrapper = () => {
    const [currentView, setCurrentView] = useState<TMenuViews>("items")
    const [businessMenu, setBusinessMenu] = useState<ICategory[]>([])
    const [isLoadingBusinessMenu, setIsLoadingBusinessMenu] = useState<boolean>(true)
    const [selectedCategory, setSelectedCategory] = useState<ICategory | null>(null)
    const [selectedCategoryDataInfo, setSelectedCategoryDataInfo] = useState<ICategory | null>(null)
    const [selectedCategoryItem, setSelectedCategoryItem] = useState<ICategoryItemReduced | null>(
        null
    )
    const [selectedCategoryItemDataInfo, setSelectedCategoryItemDataInfo] =
        useState<ICategoryItemComplete | null>(null)
    const [selectedCategoryModifier, setSelectedCategoryModifier] =
        useState<ICategoryModifierReduced | null>(null)
    const [selectedCategoryModifierDataInfo, setSelectedCategoryModifierDataInfo] =
        useState<ICategoryModifierComplete | null>(null)
    const [selectedSubItem, setSelectedSubItem] = useState<ICategorySubItemComplete | null>(null)
    const [selectedSubItemFamily, setSelectedSubItemFamily] =
        useState<ICategoryItemFamilyComplete | null>(null)

    const [isNewCategoryModalOpen, setIsNewCategoryModalOpen] = useState<boolean>(false)
    const [isEditCategoryModalOpen, setIsEditCategoryModalOpen] = useState<boolean>(false)
    const [isNewCategoryItemModalOpen, setIsNewCategoryItemModalOpen] = useState<boolean>(false)
    const [isNewCategoryModifierModalOpen, setIsNewCategoryModifierModalOpen] =
        useState<boolean>(false)
    const [isNewExclusiveModifierModalOpen, setIsNewExclusiveModifierModalOpen] =
        useState<boolean>(false)
    const [isEditExclusiveModifierModalOpen, setIsEditExclusiveModifierModalOpen] =
        useState<boolean>(false)
    const [isNewCategoryModifierItemModalOpen, setIsNewCategoryModifierItemModalOpen] =
        useState<boolean>(false)
    const [isEditCategoryModifierItemModalOpen, setIsEditCategoryModifierItemModalOpen] =
        useState<boolean>(false)
    const [isEditExclusiveModifierItemModalOpen, setisEditExclusiveModifierItemModalOpen] =
        useState<boolean>(false)
    const [isNewFamilyModalOpen, setIsNewFamilyModalOpen] = useState<boolean>(false)
    const [isEditFamilyModalOpen, setIsEditFamilyModalOpen] = useState<boolean>(false)
    const [isLinkItemToFamilyModalOpen, setIsLinkItemToFamilyModalOpen] = useState<boolean>(false)
    const [isDoForcedMenuUpdateModalOpen, setIsDoForcedMenuUpdateModalOpen] =
        useState<boolean>(false)
    const refNewCategoryItemTocategoryUid = useRef<string | null>(null)
    const refEditExclusiveModifier = useRef<ICategoryModifierComplete | null>(null)
    const refEditCategoryModifierItem = useRef<ICategoryModifierItemComplete | null>(null)
    const refEditFamily = useRef<ICategoryItemFamilyComplete | null>(null)

    const [isDeleteAnyModalOpen, setIsDeleteAnyModalOpen] = useState<boolean>(false)
    const refDeleteType = useRef<TMenuDeleteType | null>(null)
    const refDeleteUid = useRef<string | null>(null)
    const refDeleteName = useRef<string | null>(null)

    const { currentBusiness } = useContext(WrapperContext)

    const controller_lastCurrentBusinessUid = useRef<string | null>(null)

    const openModalDeleteAny = (p: IOpenModalDeleteAnyParams): void => {
        setIsDeleteAnyModalOpen(true)
        refDeleteType.current = p.kind
        refDeleteUid.current = p.uid
        refDeleteName.current = p.name
    }

    const clearModalDeleteAny = (): void => {
        refDeleteType.current = null
        refDeleteUid.current = null
        refDeleteName.current = null
    }

    const clearAll = (): void => {
        setCurrentView("items")
        setBusinessMenu([])
        setIsLoadingBusinessMenu(true)
        setSelectedCategory(null)
        setSelectedCategoryDataInfo(null)
        setSelectedCategoryItem(null)
        setSelectedCategoryModifier(null)
        setSelectedSubItemFamily(null)
        setSelectedSubItem(null)
        setSelectedCategoryModifierDataInfo(null)
        setSelectedCategoryItemDataInfo(null)
        setIsNewCategoryModalOpen(false)
        setIsEditExclusiveModifierModalOpen(false)
        setIsNewCategoryModifierItemModalOpen(false)
        setIsNewExclusiveModifierModalOpen(false)
        setIsNewCategoryItemModalOpen(false)
        setIsNewFamilyModalOpen(false)
        setIsLinkItemToFamilyModalOpen(false)
        setisEditExclusiveModifierItemModalOpen(false)
        setIsEditCategoryModalOpen(false)
        setIsDeleteAnyModalOpen(false)
        setIsNewCategoryModifierModalOpen(false)
        refNewCategoryItemTocategoryUid.current = null
        refEditExclusiveModifier.current = null
        refEditCategoryModifierItem.current = null
        refEditFamily.current = null
        clearModalDeleteAny()
    }

    useEffect(() => {
        if (currentBusiness === null) return

        if (
            controller_lastCurrentBusinessUid.current !== null &&
            controller_lastCurrentBusinessUid.current === currentBusiness.uid
        ) {
            return
        }

        if (controller_lastCurrentBusinessUid.current === null) {
            controller_lastCurrentBusinessUid.current = currentBusiness.uid
            return
        }

        controller_lastCurrentBusinessUid.current = currentBusiness.uid

        clearAll()

        // eslint-disable-next-line
    }, [currentBusiness])

    return (
        <MenuContext.Provider
            value={{
                currentView,
                setCurrentView,
                businessMenu,
                setBusinessMenu,
                isLoadingBusinessMenu,
                setIsLoadingBusinessMenu,
                isNewCategoryModalOpen,
                setIsNewCategoryModalOpen,
                isNewCategoryItemModalOpen,
                setIsNewCategoryItemModalOpen,
                refNewCategoryItemTocategoryUid,
                selectedCategory,
                setSelectedCategory,
                selectedCategoryDataInfo,
                setSelectedCategoryDataInfo,
                isNewCategoryModifierModalOpen,
                setIsNewCategoryModifierModalOpen,
                isEditCategoryModalOpen,
                setIsEditCategoryModalOpen,
                selectedCategoryItem,
                setSelectedCategoryItem,
                selectedCategoryItemDataInfo,
                setSelectedCategoryItemDataInfo,
                selectedCategoryModifier,
                setSelectedCategoryModifier,
                selectedCategoryModifierDataInfo,
                setSelectedCategoryModifierDataInfo,
                isNewCategoryModifierItemModalOpen,
                setIsNewCategoryModifierItemModalOpen,
                isNewExclusiveModifierModalOpen,
                setIsNewExclusiveModifierModalOpen,
                isEditExclusiveModifierModalOpen,
                setIsEditExclusiveModifierModalOpen,
                refEditExclusiveModifier,
                openModalDeleteAny,
                clearModalDeleteAny,
                isDeleteAnyModalOpen,
                setIsDeleteAnyModalOpen,
                refDeleteType,
                refDeleteUid,
                refDeleteName,
                isEditCategoryModifierItemModalOpen,
                setIsEditCategoryModifierItemModalOpen,
                refEditCategoryModifierItem,
                isEditExclusiveModifierItemModalOpen,
                setisEditExclusiveModifierItemModalOpen,
                isNewFamilyModalOpen,
                setIsNewFamilyModalOpen,
                refEditFamily,
                isEditFamilyModalOpen,
                setIsEditFamilyModalOpen,
                isLinkItemToFamilyModalOpen,
                setIsLinkItemToFamilyModalOpen,
                selectedSubItem,
                setSelectedSubItem,
                selectedSubItemFamily,
                setSelectedSubItemFamily,
                isDoForcedMenuUpdateModalOpen,
                setIsDoForcedMenuUpdateModalOpen,
            }}
        >
            {createPortal(<DoForcedMenuUpdateModal />, document.body)}
            {createPortal(<LinkSubItemModal />, document.body)}
            {createPortal(<EditFamilyModal />, document.body)}
            {createPortal(<NewFamilyModal />, document.body)}
            {createPortal(<EditExclusiveModifierItemModal />, document.body)}
            {createPortal(<EditModifierItemModal />, document.body)}
            {createPortal(<NewCategoryModal />, document.body)}
            {createPortal(<DeleteAnyModal />, document.body)}
            {createPortal(<EditCategoryModal />, document.body)}
            {createPortal(<NewCategoryItemModal />, document.body)}
            {createPortal(<NewCategoryModifierModal />, document.body)}
            {createPortal(<NewExclusiveModifierModal />, document.body)}
            {createPortal(<EditExclusiveModifierModal />, document.body)}
            {createPortal(<NewModifierItemModal />, document.body)}
            <Menu />
        </MenuContext.Provider>
    )
}

export default MenuContextWrapper
