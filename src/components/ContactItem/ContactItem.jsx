import './ContactItem.css';
import {useDispatch} from 'react-redux';
import api from '../../api/contact-service.js';
import {deleteContact} from "../../store/actions/contactActions.js";
import {CONTACTS_STORAGE_NAME} from "../../constants.js";
import {setEditableContact} from "../../store/actions/editableContacctActions.js";

function ContactItem({contact}) {
    const dispatch = useDispatch();
    const onContactDelete = () => {
        api
            .delete(`${CONTACTS_STORAGE_NAME}/${contact.id}`)
            .then(() => {
                dispatch(deleteContact(contact.id));
            })
            .catch((error) => {
                console.error("Unexpected error:", error);
            });
    };
    const onDoubleClick = () => {
        dispatch(setEditableContact(contact));
    };

    return (
        <div className="contact" onDoubleClick={onDoubleClick}>
            {`${contact.firstName} ${contact.lastName}`}
            <span className="X" onClick={onContactDelete}></span>
        </div>
    );
}

export default ContactItem;