"use client";
import { useEffect, useState } from "react";
import SignInPage from "../components/signIn";
import { getTicket, setTicketCookie } from "../actions";

const EligibilityPage = () => {
  const [ticket, setTicket] = useState<string>("");

  useEffect(() => {
    getTicket().then(async (data: any) => {
      const num = String(data[0].ticket_number);
      setTicket(num);
      await setTicketCookie(num);
    });
  }, []);

  return (
    <div className="sm:p-10 font-[family-name:var(--font-geist-sans)] bg-slate-200">
      <SignInPage />
    </div>
  );
};

export default EligibilityPage;
