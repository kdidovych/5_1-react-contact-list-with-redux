import {EDITABLE_CONTACT_ACTION_TYPE} from "../actions/actionTypes";
import {EMPTY_CONTACT} from "../../constants";

const initialState = EMPTY_CONTACT;

export default function editableContactsReducer(state = initialState, {type, payload}) {
    switch (type) {
        case EDITABLE_CONTACT_ACTION_TYPE:
            return payload;
        default:
            return state;
    }
}
