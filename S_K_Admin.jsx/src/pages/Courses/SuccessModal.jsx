import React, { useState } from 'react'
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";
import Select from "react-select";
import useCourseTechnologies from '../../utility/hooks/useCourseTechnologies';
import { useAddCourseTechnology } from '../../utility/hooks/useAddCourseTechnology';


export const SuccessModal = ({ successModalOpen, setSuccessModalOpen, CourseId }) => {
    const [selectedCategories, setSelectedCategories] = useState([]);
    const { data: categories } = useCourseTechnologies();

    const {
        mutate: addCourseTechnology,
        isPending,
    } = useAddCourseTechnology(); const handleaddTechnologies = () => {
        const body = selectedCategories.map((item) => ({
            techId: item.value,
        }));

        addCourseTechnology(
            {
                courseId: CourseId,
                technologies: body,
            },
            {
                onSuccess: () => {
                    setSuccessModalOpen(false);


                },

            }
        );

    }
    return (
        <Modal isOpen={successModalOpen} toggle={() => setSuccessModalOpen(false)}>
            <ModalHeader>
                <p >
                    دسته‌بندی‌های دوره را انتخاب نمایید.
                </p>            </ModalHeader>

            <ModalBody>


                <Select
                    isMulti
                    options={categories?.map((item) => ({
                        value: item.id,
                        label: item.techName,
                    }))}
                    value={selectedCategories}
                    onChange={setSelectedCategories}
                    placeholder="دسته‌بندی‌ها را انتخاب کنید..."
                    closeMenuOnSelect={false}
                />
            </ModalBody>

            <ModalFooter>
                <Button
                    color="primary"
                    onClick={handleaddTechnologies}
                    disabled={isPending || !selectedCategories.length}
                >
                    {isPending ? "در حال تایید..." : "تایید"}
                </Button>

                <Button
                    color="secondary"
                    onClick={() => setSuccessModalOpen(false)}
                >
                    بعداً
                </Button>
            </ModalFooter>
        </Modal>
    )
}
