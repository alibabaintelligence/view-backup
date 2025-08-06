import PhoneFlipIcon from "@/components/Icons/phone-flip"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"
import { formatPhoneNumber } from "@/shared/utils/phones"

interface Props {
    conversation: ICustomer
}

const Conversation = ({ conversation }: Props) => {
    const isCurrentConversation = false

    const getName = (): string => {
        if (conversation.name === null) return "# Usuario sin nombre"
        return conversation.name
    }

    return (
        <button
            className={`flex w-full flex-col p-2 bg-base-300 border-base-300 rounded-[6px] gap-2 items-start hover:bg-base-300-hover border hover:border-base-200-active ${isCurrentConversation ? "!bg-base-200-active" : ""}`}
        >
            <div className="text-[.8rem] truncate w-full pr-2 text-left text-slate-300">
                {getName()}
            </div>
            <div className="w-full flex gap-1 items-center">
                <div className="flex items-center">
                    <PhoneFlipIcon className="fill-slate-600" width="12.5" height="12.5" />
                </div>
                <div className="text-[.8rem] text-slate-600">
                    +{conversation.phone_country_code}{" "}
                    {formatPhoneNumber(conversation.phone_number)}
                </div>
            </div>
        </button>
    )
}
export default Conversation
