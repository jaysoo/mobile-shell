import React from 'react';
import { Modal } from '@acme/design-system';

// Relies on closeOnOverlayClick, which Dialog does not support.
// A straight Modal -> Dialog swap drops this behavior -> needs a human.
export function MenuModal(props: { isOpen: boolean; onClose: () => void }) {
  return (
    <Modal
      isOpen={props.isOpen}
      onClose={props.onClose}
      closeOnOverlayClick={true}
    >
      <nav>Menu</nav>
    </Modal>
  );
}
