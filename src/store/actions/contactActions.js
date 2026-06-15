import {CONTACT_ACTION_TYPES} from "./actionTypes";

/**
 * @returns {{type: string}}
 */
export const getContacts = (contacts) => {
    return {
        'type': CONTACT_ACTION_TYPES.GET,
        'payload': contacts
    }
}

/**
 * @param {Object} contact
 * @returns {{type: string, payload: Object}}
 */
export const addContact = (contact) => {
    return {
        'type': CONTACT_ACTION_TYPES.ADD,
        'payload': contact
    }
}

/**
 * @param {Object} contact
 * @returns {{type: string, payload: Object}}
 */
export const updateContact = (contact) => {
    return {
        'type': CONTACT_ACTION_TYPES.EDIT,
        'payload': contact
    }
}

/**
 * @param {string} id
 * @returns {{type: string, payload: string}}
 */
export const deleteContact = (id) => {
    return {
        'type': CONTACT_ACTION_TYPES.DELETE,
        'payload': id
    }
}
