import { useParams } from "react-router-dom";


import ComponentSpinner from "../../../@core/components/spinner/Loading-spinner";
import { useNewsDetail } from "../../../utility/hooks/useNewsDetail";
import NewsHeader from "./NewsHeader";
import NewsStatsSidebar from "./NewsStatsSidebar";
import NewsMain from "./NewsMain";
import AddNewsModal from "../AddNewsModal";
import { useState } from "react";

export default function NewsDetailPage() {
    const { id } = useParams();
    const [open, setOpen] = useState(false);
    const toggle = () => {
        setOpen(prev => !prev);
    };
    const { data, isLoading, error } = useNewsDetail(id);
    console.log("course data:", data);

    if (isLoading) return <ComponentSpinner />;

    return (
        <div className="d-flex flex-column gap-2">

            {/* 🟢 HEADER */}
            <NewsHeader news={data} setOpen={setOpen} />

            <div className="row g-2">

                <div className="col-12 col-lg-9">
                    <div className="p-2 rounded shadow-sm bg-theme-dark">
                        <NewsMain news={data} />
                    </div>
                </div>

                <div className="col-12 col-lg-3">
                    <NewsStatsSidebar news={data} />

                </div>

            </div>
            <AddNewsModal
                open={open}
                toggle={toggle}
                mode="edit"
                Detail={data}
            />
        </div>
    );
}