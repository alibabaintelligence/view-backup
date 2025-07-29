import { ENDPOINT, ENDPOINT_RESPONSE, ENDPOINT_RESPONSE_DATA } from "@/shared/interfaces/endpoints.interfaces";
import axios from "../index";
import { getCookie } from "@/shared/utils/token";
import { DEBUG } from "@/config/rules";
import {
    IMsg
} from "@/shared/interfaces/bots.interfaces";
import { BASE_ROUTE_FATAL_RESPONSE, NO_INTERNET } from "@/shared/toastr/base.toastr";
import { CONSOLE } from "@/logger/console";

export interface ISendAMessageBody {
    text: string;
    type: "",
    from: "",
    id: "",
    timestamp: "",
}
export interface ISendAMessageData {
    msg: IMsg
}

export const sendAMessageEndpoint: ENDPOINT<ISendAMessageBody, null, ISendAMessageData | null> = (params) => {
    const id = "sendAMessageEndpoint";

    return async () => {
        let res: ENDPOINT_RESPONSE<ISendAMessageData | null> = [null, null, id, -1];
        try {
            if (!params) {
                const error: Error = new Error(BASE_ROUTE_FATAL_RESPONSE);
                res = [null, error, id, -1];
                return res;
            }
            const { body } = params;
    
            if (!body) {
                const error: Error = new Error(BASE_ROUTE_FATAL_RESPONSE);
                res = [null, error, id, -1];
                return res;
            }
    
            const axiosRes = await axios.post(`/v1/lorem/ipsum`, {
                headers: {
                    'X-CSRF-TOKEN': getCookie('csrf_access_token')
                }
            });
            const responseData: ENDPOINT_RESPONSE_DATA = axiosRes.data;
            const status: number = axiosRes.status;
    
            // todo status de HTTP mayor a 299 es Error
            if (axiosRes.status > 299) {
                const error: Error = new Error(responseData.msg);
                if (DEBUG) {
                    CONSOLE.error(error, id);
                }
                res = [null, error, id, status];
                return res;
            }
    
            const data: ISendAMessageData = responseData.data;
    
            res = [data, null, id, status];
            return res;
        } catch (e: any) {
            CONSOLE.error(e, id);
            const error: Error = new Error(NO_INTERNET);
            res = [null, error, id, -1];
            return res;
        }
    }
};
