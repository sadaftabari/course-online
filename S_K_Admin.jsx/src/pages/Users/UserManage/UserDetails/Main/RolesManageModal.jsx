import { Modal, ModalHeader, ModalBody, ModalFooter, Input, Button } from "reactstrap";
import Select from "react-select";
import React, { useState } from 'react'
import { useAddUserAccess } from "../../../../../utility/hooks/useAddUserAccess";

export const RolesManageModal = ({ modalOpen, setModalOpen, users,userId }) => {


const [selectedRoles, setSelectedRoles] = useState("");
    const roleOptions = users?.roles?.map((role) => ({
        value: role.id,
        label: role.name,
    }));
   
const { mutate: addAccess, isPending } = useAddUserAccess();

const handleAddRole = () => {
  addAccess(
    {
      userId,
      roleId: selectedRoles,
    },
    {
      onSuccess: () => {
        setModalOpen(false);
      },
      onError: (error) => {
        console.error(error);
      },
    }
  );
};

    return (
        <Modal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)}>

            <ModalHeader toggle={() => setModalOpen(false)}>
                مدیریت نقش‌ها
            </ModalHeader>

            <ModalBody>

                <label className="mb-1">انتخاب نقش‌ها</label>

               <Select
  options={roleOptions}
  value={roleOptions?.find((r) => r.value === selectedRoles)}
  onChange={(selected) => {
    setSelectedRoles(selected?.value || null);
  }}
  placeholder="انتخاب نقش..."
  className="react-select-container"
  classNamePrefix="react-select"
/>

            </ModalBody>

            <ModalFooter>

                <Button color="primary" onClick={() => handleAddRole()}>
                    ذخیره
                </Button>

                <Button color="secondary" onClick={() => setModalOpen(false)}>
                    لغو
                </Button>

            </ModalFooter>

        </Modal>
    )
}

