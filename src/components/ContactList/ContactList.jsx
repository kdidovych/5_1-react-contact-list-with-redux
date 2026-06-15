import {connect} from 'react-redux';
import ContactItem from '../ContactItem/ContactItem.jsx';
import {useEffect} from 'react';
import {setEditableContact} from '../../store/actions/editableContacctActions.js';
import api from '../../api/contact-service.js';
import './ContactList.css';
import {CONTACTS_STORAGE_NAME, EMPTY_CONTACT} from "../../constants.js";
import {getContacts} from "../../store/actions/contactActions.js";

function ContactList({contacts, setEditableContact, getContacts}) {
    useEffect(() => {
        api
            .get(CONTACTS_STORAGE_NAME)
            .then(({data}) => {
                getContacts(data ?? []);
            })
            .catch((error) => {
                console.error("Unexpected error:", error);
            });
    }, [getContacts]);

    const cleanForm = () => {
        setEditableContact(EMPTY_CONTACT);
    }

    return (
        <section className="contact-list-section">
            <div className="contact-list-items">
                {contacts.map(
                    item => <ContactItem key={'contactId-' + item.id} contact={item}/>
                )}
            </div>
            <div className='contact-list-buttons'>
                <button onClick={cleanForm}>New</button>
            </div>
        </section>
    );
}

const mapStateToProps = (state) => {
    console.log(state);
    return {
        contacts: state.contacts
    };
};
const mapActionsToProps = {
    setEditableContact,
    getContacts
}
export default connect(mapStateToProps, mapActionsToProps)(ContactList);