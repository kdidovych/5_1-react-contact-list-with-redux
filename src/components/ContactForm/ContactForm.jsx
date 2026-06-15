import {useState} from 'react';
import {CONTACTS_STORAGE_NAME, EMPTY_CONTACT} from '../../constants';
import './ContactForm.css';
import {connect, useDispatch} from "react-redux";
import api from '../../api/contact-service.js';
import {setEditableContact} from "../../store/actions/editableContacctActions.js";
import {addContact, deleteContact, updateContact} from "../../store/actions/contactActions.js";

function ContactForm({editableContact}) {
    const dispatch = useDispatch();
    const [contact, setContact] = useState(EMPTY_CONTACT);
    if (contact.id !== editableContact.id) {
        setContact(editableContact);
    }

    /** @param {Event} event */
    const onFormSubmit = (event) => {
        event.preventDefault();
        if (contact.id) {
            api
                .put(`${CONTACTS_STORAGE_NAME}/${contact.id}`, contact)
                .then(({data}) => {
                    setContact(data);
                    dispatch(updateContact(data));
                })
                .catch((error) => {
                    console.error("Unexpected error:", error);
                });
        } else {
            api
                .post(CONTACTS_STORAGE_NAME, contact)
                .then(({data}) => {
                    setContact(EMPTY_CONTACT);
                    dispatch(setEditableContact(EMPTY_CONTACT));
                    dispatch(addContact(data));
                })
                .catch((error) => {
                    console.error("Unexpected error:", error);
                });
        }
    }

    /**
     * @param {HTMLElement} input
     * @param {string|undefined} value
     */
    const updateStateInput = (input, value) => {
        const updatedContact = structuredClone(contact);
        updatedContact[input.name] = value ?? input.value;
        setContact(updatedContact);
    }

    /** @param {Event} event */
    const onInputChange = (event) => {
        updateStateInput(event.target);
    }

    /** @param {Event} event */
    const cleanInput = (event) => {
        event.stopPropagation();
        updateStateInput(event.target.parentElement.querySelector('input'), '');
    }

    const onContactDelete = () => {
        if (contact.id) {
            api
                .delete(`${CONTACTS_STORAGE_NAME}/${contact.id}`)
                .then(() => {
                    setContact(EMPTY_CONTACT);
                    dispatch(setEditableContact(EMPTY_CONTACT));
                    dispatch(deleteContact(contact.id));
                })
                .catch((error) => {
                    console.error("Unexpected error:", error);
                });
        } else {
            setContact(EMPTY_CONTACT);
        }
    }

    return (
        <section className="contact-form-section">
            <form className="contact-form" onSubmit={onFormSubmit}>
                <div className="inputs-container">
                    <input
                        type="hidden"
                        name="id"
                        value={contact.id}/>
                    <label>
                        <input
                            type="text"
                            name="firstName"
                            placeholder="FirstName"
                            value={contact.firstName}
                            onChange={onInputChange}
                            required/>
                        <span className='X' onClick={cleanInput}></span>
                    </label>
                    <label>
                        <input
                            type="text"
                            name="lastName"
                            placeholder="LastName"
                            value={contact.lastName}
                            onChange={onInputChange}
                            required/>
                        <span className='X' onClick={cleanInput}></span>
                    </label>
                    <label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={contact.email}
                            onChange={onInputChange}
                            autoComplete="on"
                            required/>
                        <span className='X' onClick={cleanInput}></span>
                    </label>
                    <label>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone"
                            value={contact.phone}
                            onChange={onInputChange}
                            autoComplete="on"
                            required/>
                        <span className='X' onClick={cleanInput}></span>
                    </label>
                </div>
                <div className="form-buttons">
                    <button type="submit">Save</button>
                    {contact.id
                        ? <button type="button" onClick={onContactDelete}>Delete</button>
                        : ""
                    }
                </div>
            </form>
        </section>
    );
}

const mapStateToProps = (state) => {
    return {
        editableContact: state.editableContact
    };
};
export default connect(mapStateToProps)(ContactForm);