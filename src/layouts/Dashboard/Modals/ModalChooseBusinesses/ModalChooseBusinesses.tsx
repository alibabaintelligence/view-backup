import PopUp from "@/components/PopUp/PopUp"
import styles from "./ModalChooseBusinesses.module.css"
import { useContext } from "react"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import { formatPhoneNumber } from "@/shared/utils/phones"
import PhoneIcon from "@/components/Icons/phone-flip"
import { setPreferredBusinessUIDCache } from "@/cache/businesses"

const ModalChooseBusinesses = () => {
    const {
        isOpenModalChooseBusinesses,
        setIsOpenModalChooseBusinesses,
        businesses,
        setCurrentBusiness,
        currentBusiness,
    } = useContext(WrapperContext)

    const cleverlySelectBusiness = (business: IBusiness): void => {
        setCurrentBusiness(business)
        setIsOpenModalChooseBusinesses(false)
        setPreferredBusinessUIDCache(business.uid)
    }

    return (
        <PopUp isOpen={isOpenModalChooseBusinesses} setIsOpen={setIsOpenModalChooseBusinesses}>
            <div className="flex flex-col gap-4 min-w-[600px] max-w-[600px]">
                <div className="text-[1.2rem]">Escoger comercio</div>
                <div className="text-[.9rem] text-slate-300">
                    * Selecciona uno de tus comercios para ver su información:
                </div>
                <div className={styles.businesses}>
                    {businesses.map((business: IBusiness, index: number) => {
                        return (
                            <button
                                key={index}
                                className={`${styles.business} ${currentBusiness?.uid === business.uid && styles.selected}`}
                                onClick={() => {
                                    cleverlySelectBusiness(business)
                                }}
                            >
                                <div className={styles.business_left}>
                                    <div className={styles.business_left_nickname}>
                                        {business.nickname}
                                    </div>
                                    <div className={styles.business_left_name_id}>
                                        @{business.name_id}
                                    </div>
                                </div>
                                <div className={styles.business_right}>
                                    <div>
                                        <PhoneIcon
                                            width="12"
                                            height="12"
                                            className="fill-slate-200"
                                        />
                                    </div>
                                    <div className={styles.business_right_phone}>
                                        +{business.phone_country_code}{" "}
                                        {formatPhoneNumber(business.phone_number)}
                                    </div>
                                </div>
                            </button>
                        )
                    })}
                </div>
            </div>
        </PopUp>
    )
}

export default ModalChooseBusinesses
