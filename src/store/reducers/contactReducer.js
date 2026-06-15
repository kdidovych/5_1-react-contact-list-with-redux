import {CONTACT_ACTION_TYPES} from "../actions/actionTypes.js";

const initialState = [];

export default function contactsReducer(state = initialState, {type, payload}) {
    switch (type) {
        case CONTACT_ACTION_TYPES.GET:
            return payload;
        case CONTACT_ACTION_TYPES.ADD:
            return [...state, payload];
        case CONTACT_ACTION_TYPES.EDIT:
            return state.map((contact) => contact.id === payload.id ? payload : contact);
        case CONTACT_ACTION_TYPES.DELETE:
            return state.filter(({id}) => id !== payload);
        default:
            return state;
    }
}