import React from "react";
import MainOffice from "./MainOffice";
import PhoneSupport from "./PhoneSupport";
import EmailAddress from "./EmailAddress";
import LocationCard from "./LocationCard";

export default function OfficeLocation() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-brand-blue">Office Location</h2>
      <MainOffice />
      <PhoneSupport />
      <EmailAddress />
      <LocationCard />
    </div>
  );
}
