import {CONTACT_ACTION_TYPES} from "../actions/actionTypes.js";

const initialState = {
    items: []
};

export default function contactsReducer(state = initialState, {type, payload}) {
    switch (type) {
        case CONTACT_ACTION_TYPES.GET:
            return {items: payload};
        case CONTACT_ACTION_TYPES.ADD:
            return {items: [...state.items, payload]};
        case CONTACT_ACTION_TYPES.EDIT:
            return {items: state.items.map((contact) => contact.id === payload.id ? payload : contact)};
        case CONTACT_ACTION_TYPES.DELETE:
            return {items: state.items.filter(({id}) => id !== payload)};
        default:
            return state;
    }
}