import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { UpdateProfileInfo } from "../../Services/UpdateProfileInfo";
import { toast } from "react-toastify";
import { GetUserDetail } from "../../Services/GetUserDetail";
import MapFlyTo from "./MapFlyTo";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const ClickHandler = ({ setPosition }) => {
  useMapEvents({
    click(e) {
      setPosition({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      });
    },
  });
  return null;
};




export const DashboardProfileMap = ({ userData, setUserData }) => {
  const [position, setPosition] = useState(null);
  const [searchText, setSearchText] = useState("");
  console.log("userData", userData);


  const handleSetPosition = async (pos) => {
    console.log("userData2", userData);

    setPosition(pos);

    try {
      const data = await UpdateProfileInfo({
        lastName: userData?.lName || "",
        firstName: userData?.fName || "",
        aboutMe: userData?.userAbout || "",
        codeMeli: userData?.nationalCode || "",
        telegramLink: userData?.telegramLink || "",
        address: userData?.homeAdderess || "",
        birthDay: userData?.birthDay || "2000-01-01",
        gender: userData?.gender ? "male" : "female",
        linkdinProfile: userData.linkdinProfile || "",
        telegramLink: userData.telegramLink || "",
        receiveMessageEvent: userData?.receiveMessageEvent ?? false,
        latitude: pos.lat,
        longitude: pos.lng,
      });
      const userdata = await GetUserDetail();

      console.log(88888888, userdata);

      setUserData(userdata);

      console.log("Profile updated:", data);

      toast.success("اطلاعات با موفقیت ذخیره شد");
    } catch (error) {
      console.log(error);

      toast.error(error.message || "خطا در ذخیره اطلاعات");
    }
  };
  const handleSearch = async () => {
    if (!searchText) return;

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${searchText}`
    );

    const data = await res.json();

    if (data.length > 0) {
      const first = data[0];

      const pos = {
        lat: parseFloat(first.lat),
        lng: parseFloat(first.lon),
      };

      setPosition(pos);

    }
  };
  return (

    <div className="w-full"   >

      <div className="flex gap-2 mb-3">
        <input
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="جستجوی شهر یا آدرس..."
          className="w-full border rounded px-3 py-2 outline-none focus:border-blue-500"
        />

        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      <div className="w-full h-100 ">
        <MapContainer
          center={[40.4093, 49.8671]} // Baku default
          zoom={12}
          className="w-full h-full rounded-xl"
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {/* click handler */}
          <ClickHandler setPosition={handleSetPosition} />

          {/* marker */}
          {position && <Marker position={[position.lat, position.lng]} />}
          <MapFlyTo position={position} />
        </MapContainer>

      </div>
    </div>
  )
};