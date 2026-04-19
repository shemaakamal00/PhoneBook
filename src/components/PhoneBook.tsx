import Contact from "./Contact";
import type { ContactType } from "../types/Contact";
import { useState } from "react";

export default function PhoneBook() {
  const [contacts, setContacts] = useState<ContactType[]>([
    { id: 1, name: "Anna", number: "123-456-7890", isBusiness: false, isFavorite: false },
    { id: 2, name: "Anka", number: "987-654-3210", isBusiness: true, isFavorite: false },
    { id: 3, name: "Ania", number: "555-555-5555", isBusiness: false, isFavorite: false },
  ]);

  function toggleFavorite(id: number) {
    setContacts((prevContacts) =>
      prevContacts.map((contact) =>
        contact.id === id
          ? { ...contact, isFavorite: !contact.isFavorite }
            : contact,
        ),
        );
    }

  function deleteContact(id: number) {
    setContacts((prevContacts) =>
      prevContacts.filter((contact) => contact.id !== id),
    );
  }

  function updateContact(updatedContact: ContactType) {
    setContacts((prevContacts) =>
      prevContacts.map((contact) =>
        contact.id === updatedContact.id ? updatedContact : contact,
      ),
    );
  }

  return (
    <ul className="phonebook-list">
      {contacts.map((contact) => (
        <Contact
          key={contact.id}
          contact={contact}
          onFavorite={toggleFavorite}
          onDelete={deleteContact}
          onUpdate={updateContact}
        />
      ))}
    </ul>
  );
}
