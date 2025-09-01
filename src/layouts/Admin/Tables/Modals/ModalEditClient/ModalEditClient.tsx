import PopUp from "@/components/PopUp/PopUp"
import styles from "./ModalEditClient.module.css"
import { useContext, useEffect, useState } from "react"
import Button from "@/components/Button/Button"
import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import { AdminContext } from "@/layouts/Admin/Admin.context"
import InfoIcon from "@/components/Icons/circle-info"
import BusinessIcon from "@/components/Icons/briefcase"
import ChevronLeftIcon from "@/components/Icons/chevron-left"
import XMarkIcon from "@/components/Icons/xmark"
import RefreshIcon from "@/components/Icons/repeat"
import { useModalEditClient } from "./useModalEditClient"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import { TClientPrivileges } from "@/shared/interfaces/clients/clients.interfaces"
import ModalEditClientSkeleton from "./ModalEditClient.skeleton"
import DropDownSearch, { IValue } from "@/components/DropdownSearch/DropdownSearch"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

const ModalEditClient = () => {
    const { isOpenModalEditClient, setIsOpenModalEditClient, refClientToUpdate, adminBusinesses } =
        useContext(AdminContext)
    const { client } = useContext(WrapperContext)

    const {
        onSubmit,
        linkedBusinesses,
        setLinkedBusinesses,
        privileges,
        setPrivileges,
        isLoading,
        setIsLoading,
        onError,
        setOnError,
        getDetailedInfo,
        setIsLoadingDetailedInfo,
        isLoadingDetailedInfo,
        dataSnapShot,
    } = useModalEditClient()

    const [newSelectionOfBusiness, setNewSelectionOfBusiness] = useState<string>("")
    const [newSelectionOfPrivilege, setNewSelectionOfPrivilege] = useState<string>("")
    const [isAddingSpecialWindow, setIsAddingSpecialWindow] = useState<
        "businesses" | "privileges" | null
    >(null)

    const clear = (): void => {
        setLinkedBusinesses([])
        setPrivileges([])
        setIsLoading(false)
        setIsAddingSpecialWindow(null)
        setNewSelectionOfBusiness("")
        setNewSelectionOfPrivilege("")
        setIsLoadingDetailedInfo(true)
        setOnError(null)
        refClientToUpdate.current = null
        dataSnapShot.current = null
    }

    const hydrateData = (): void => {
        if (refClientToUpdate.current === null) return
        getDetailedInfo()
    }

    const isDisabled = (): boolean => {
        if (dataSnapShot.current === null) return true

        const prevBusinesses = dataSnapShot.current.info.businesses
        const prevPrivileges = dataSnapShot.current.info.privileges

        if (prevBusinesses.length !== linkedBusinesses.length) return false
        if (prevPrivileges.length !== privileges.length) return false

        for (let i = 0; i < linkedBusinesses.length; i++) {
            let isOnLinkedBusinesses = false

            for (let j = 0; j < prevBusinesses.length; j++) {
                if (prevBusinesses[j].uid === linkedBusinesses[i].uid) {
                    isOnLinkedBusinesses = true
                    break
                }
            }

            if (isOnLinkedBusinesses) continue

            return false
        }
        for (let i = 0; i < privileges.length; i++) {
            if (prevPrivileges.includes(privileges[i])) continue
            return false
        }

        return true
    }

    const getParsedBusinesses = (): IValue[] => {
        const pv: IValue[] = []

        for (let i = 0; i < adminBusinesses.length; i++) {
            let isOnLinkedBusinesses = false

            for (let j = 0; j < linkedBusinesses.length; j++) {
                if (linkedBusinesses[j].uid === adminBusinesses[i].uid) {
                    isOnLinkedBusinesses = true
                    break
                }
            }

            if (isOnLinkedBusinesses) continue

            pv.push({
                key: adminBusinesses[i].uid,
                value: adminBusinesses[i].nickname,
            })
        }

        return pv
    }

    const getParsedPrivileges = (): IValue[] => {
        const pv: IValue[] = []
        const availablePriv: TClientPrivileges[] = ["superadmin"]

        for (let i = 0; i < availablePriv.length; i++) {
            if (privileges.includes(availablePriv[i])) continue
            pv.push({
                key: availablePriv[i],
                value: availablePriv[i],
            })
        }

        return pv
    }

    const canIUpdatePriv = (value: TClientPrivileges): boolean => {
        if (client === null) return false
        if (refClientToUpdate.current === null) return false
        if (client.uid === refClientToUpdate.current.uid && value === "superadmin") return false
        return true
    }

    const getParsedNewSelectionBusiness = (): string | null => {
        for (let i = 0; i < adminBusinesses.length; i++) {
            if (adminBusinesses[i].uid !== newSelectionOfBusiness) continue

            return adminBusinesses[i].nickname
        }

        return null
    }
    const getBusinessByUid = (uid: string): IBusiness | null => {
        for (let i = 0; i < adminBusinesses.length; i++) {
            if (adminBusinesses[i].uid !== uid) continue

            return adminBusinesses[i]
        }

        return null
    }

    useEffect(() => {
        if (!isOpenModalEditClient) return
        hydrateData()
        // eslint-disable-next-line
    }, [isOpenModalEditClient])

    return (
        <PopUp clear={clear} isOpen={isOpenModalEditClient} setIsOpen={setIsOpenModalEditClient}>
            <div className="flex gap-4 w-fit">
                <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                    <div className="text-[1.2rem] mb-[5px]">Editar cliente</div>
                    {isLoadingDetailedInfo && <ModalEditClientSkeleton />}
                    {!isLoadingDetailedInfo && (
                        <form onSubmit={onSubmit} className="flex flex-col gap-4">
                            <div className="text-slate-200 mb-[-8px] text-[.9rem] flex gap-2 items-center">
                                <span>
                                    <BusinessIcon
                                        width="15"
                                        height="15"
                                        className="fill-slate-200"
                                    />
                                </span>
                                <span>Comercios enlazados:</span>
                                {isAddingSpecialWindow !== "businesses" && (
                                    <button
                                        onClick={() => {
                                            setIsAddingSpecialWindow("businesses")
                                        }}
                                        type="button"
                                        className="ml-auto bg-slate-800 hover:bg-slate-700 mr-1 transition-colors px-2 gap-2 h-[20px] rounded-md flex justify-center items-center"
                                    >
                                        <RefreshIcon
                                            className="fill-slate-200"
                                            width="12.5px"
                                            height="12.5px"
                                        />
                                        modificar
                                    </button>
                                )}
                            </div>
                            <div className="flex flex-col w-full gap-2 h-fit max-h-[200px] overflow-y-auto px-1">
                                {linkedBusinesses.length === 0 && (
                                    <div className="w-full text-center text-[.8rem] text-slate-300 mt-2">
                                        Aún no tiene comercios enlazados
                                    </div>
                                )}
                                {linkedBusinesses.map((value: IBusiness, index: number) => {
                                    return (
                                        <div
                                            key={index}
                                            className="w-full py-1 px-2 bg-base-200 rounded-md text-[.9rem] text-slate-200 flex justify-between items-start"
                                        >
                                            <div className="flex flex-col gap-1">
                                                <div>{value.nickname}</div>
                                                <div className="text-slate-400 text-[.7rem]">
                                                    @{value.name_id}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    setLinkedBusinesses((prev) => [
                                                        ...prev.slice(0, index),
                                                        ...prev.slice(index + 1, prev.length),
                                                    ])
                                                }}
                                                type="button"
                                                className="bg-slate-600 hover:bg-slate-500 w-[20px] h-[20px] rounded-md flex justify-center items-center"
                                            >
                                                <XMarkIcon
                                                    className="fill-slate-200"
                                                    width="12.5px"
                                                    height="12.5px"
                                                />
                                            </button>
                                        </div>
                                    )
                                })}
                            </div>
                            <div className="text-slate-200 mb-[-8px] text-[.9rem] mt-3 flex gap-2 items-center">
                                <span>
                                    <InfoIcon width="15" height="15" className="fill-slate-200" />
                                </span>
                                <span>Privilegios especiales:</span>
                                {isAddingSpecialWindow !== "privileges" && (
                                    <button
                                        onClick={() => {
                                            setIsAddingSpecialWindow("privileges")
                                        }}
                                        type="button"
                                        className="ml-auto bg-slate-800 hover:bg-slate-700 mr-1 transition-colors px-2 gap-2 h-[20px] rounded-md flex justify-center items-center"
                                    >
                                        <RefreshIcon
                                            className="fill-slate-200"
                                            width="12.5px"
                                            height="12.5px"
                                        />
                                        modificar
                                    </button>
                                )}
                            </div>
                            <div className="flex flex-col w-full gap-2 h-fit max-h-[200px] overflow-y-auto px-1">
                                {privileges.length === 0 && (
                                    <div className="w-full text-center text-[.8rem] text-slate-300 mt-2">
                                        Aún no tiene privilegios especiales
                                    </div>
                                )}
                                {privileges.map((value: TClientPrivileges, index: number) => {
                                    return (
                                        <div
                                            key={index}
                                            className="w-full py-1 px-2 bg-base-200 rounded-md text-[.9rem] text-slate-200 flex justify-between items-start"
                                        >
                                            <div className="flex flex-col gap-1">
                                                <div>{value}</div>
                                            </div>
                                            {canIUpdatePriv(value) && (
                                                <button
                                                    onClick={() => {
                                                        setPrivileges((prev) => [
                                                            ...prev.slice(0, index),
                                                            ...prev.slice(index + 1, prev.length),
                                                        ])
                                                    }}
                                                    type="button"
                                                    className="bg-slate-600 hover:bg-slate-500 w-[20px] h-[20px] rounded-md flex justify-center items-center"
                                                >
                                                    <XMarkIcon
                                                        className="fill-slate-200"
                                                        width="12.5px"
                                                        height="12.5px"
                                                    />
                                                </button>
                                            )}
                                            {!canIUpdatePriv(value) && (
                                                <div className="text-[.7rem] text-slate-400 h-full flex items-center">
                                                    * (Tú)
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                            {onError !== null && (
                                <div className={styles.error}>
                                    <CircleExclamationIcon width="15" height="15" type="error" />
                                    <div className="!w-[calc(100%-10px-10px)] text-[14px]">
                                        {onError}
                                    </div>
                                </div>
                            )}

                            <Button
                                className="ml-auto mt-4 w-[170px]"
                                isLoading={isLoading}
                                btnType="submit"
                                type="primary"
                                disabled={isDisabled()}
                            >
                                Editar
                            </Button>
                        </form>
                    )}
                </div>
                {isAddingSpecialWindow === "businesses" && (
                    <div className="ml-10 flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                        <div className="flex justify-start gap-2 items-center">
                            <span>
                                <BusinessIcon width="15" height="15" className="fill-slate-200" />
                            </span>
                            Enlazar comercios
                        </div>
                        <div className="w-full flex justify-start">
                            <button
                                onClick={() => {
                                    setIsAddingSpecialWindow(null)
                                }}
                                type="button"
                                className="ml-auto bg-slate-800 text-[.8rem] hover:bg-slate-700 mr-1 transition-colors px-2 gap-2 h-[20px] rounded-md flex justify-center items-center"
                            >
                                <ChevronLeftIcon
                                    className="fill-slate-200"
                                    width="12.5px"
                                    height="12.5px"
                                />
                                volver
                            </button>
                        </div>
                        <div className="w-full">
                            <DropDownSearch
                                selectedValueKey={newSelectionOfBusiness}
                                list={getParsedBusinesses()}
                                placeholderBtn="Nombre del comercio"
                                value={getParsedNewSelectionBusiness()}
                                setValue={(val: IValue) => {
                                    const link = getBusinessByUid(val.key)
                                    if (link !== null) {
                                        setLinkedBusinesses((prev) => [
                                            {
                                                ...link,
                                                is_new: true,
                                            },
                                            ...prev,
                                        ])
                                    }
                                    setNewSelectionOfBusiness("")
                                }}
                                placeholderFilter="Busca por nombre"
                            />
                        </div>
                    </div>
                )}
                {isAddingSpecialWindow === "privileges" && (
                    <div className="ml-10 flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                        <div className="flex justify-start gap-2 items-center">
                            <span>
                                <InfoIcon width="15" height="15" className="fill-slate-200" />
                            </span>
                            Enlazar privilegios especiales
                        </div>
                        <div className="w-full flex justify-start">
                            <button
                                onClick={() => {
                                    setIsAddingSpecialWindow(null)
                                }}
                                type="button"
                                className="ml-auto bg-slate-800 text-[.8rem] hover:bg-slate-700 mr-1 transition-colors px-2 gap-2 h-[20px] rounded-md flex justify-center items-center"
                            >
                                <ChevronLeftIcon
                                    className="fill-slate-200"
                                    width="12.5px"
                                    height="12.5px"
                                />
                                volver
                            </button>
                        </div>
                        <div className="w-full">
                            <DropDownSearch
                                selectedValueKey={newSelectionOfPrivilege}
                                list={getParsedPrivileges()}
                                placeholderBtn="Nombre del privilegio"
                                value={
                                    newSelectionOfPrivilege === "" ? null : newSelectionOfPrivilege
                                }
                                setValue={(val: IValue) => {
                                    setPrivileges((prev) => [val.key as TClientPrivileges, ...prev])
                                    setNewSelectionOfPrivilege("")
                                }}
                                placeholderFilter="Busca por nombre del privilegio"
                            />
                        </div>
                    </div>
                )}
            </div>
        </PopUp>
    )
}

export default ModalEditClient
