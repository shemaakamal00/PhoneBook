import type { ContactType } from "../types/Contact";
import { useState } from "react";

type ContactProps = {
  contact: ContactType;
  onFavorite: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (updatedContact: ContactType) => void;
};

export default function Contact({
  contact,
  onFavorite,
  onDelete,
  onUpdate,
}: ContactProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(contact.name);
  const [editedNumber, setEditedNumber] = useState(contact.number);

  function handleSave() {
    onUpdate({
      ...contact,
      name: editedName,
      number: editedNumber,
    });
    setIsEditing(false);
  }

  function handleCancel() {
    setEditedName(contact.name);
    setEditedNumber(contact.number);
    setIsEditing(false);
  }

  const className = [
    contact.isBusiness ? "business" : "",
    contact.isFavorite ? "favorite" : "",
    isEditing ? "editing" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={className}>
      {isEditing ? (
        <>
          <div className="contact-info">
            <input
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
            />
            <input
              type="text"
              value={editedNumber}
              onChange={(e) => setEditedNumber(e.target.value)}
            />
          </div>

          <div className="button-group">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSave();
              }}
            >
              💾 Save
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCancel();
              }}
            >
              ❌ Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <span className="contact-info">
            {contact.name} - {contact.number}
            {contact.isBusiness && <span className="badge">Business</span>}
          </span>

          <div className="button-group">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFavorite(contact.id);
              }}
            >
              {contact.isFavorite ? "★ Favorited" : "☆ Favorite"}
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
              }}
            >
              ✏️ Edit
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(contact.id);
              }}
            >
              🗑️ Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}
